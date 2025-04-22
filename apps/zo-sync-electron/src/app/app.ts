import {
  BrowserWindow,
  shell,
  screen,
  ipcMain,
  Menu,
  dialog,
  app as ElectronApp,
} from 'electron';
import { rendererAppName, rendererAppPort } from './constants';
import { environment } from '../environments/environment';
import { join } from 'path';
import { format } from 'url';
import * as moment from 'moment-timezone';
import axios from 'axios';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from 'fs';
import * as path from 'path';
import * as xml2js from 'xml2js';
import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { CronJob } from 'cron';
import { blobToBase64, convertToBlob } from './helpers';
import installExtension, { REDUX_DEVTOOLS } from 'electron-devtools-installer';

export default class App {
  // Keep a global reference of the window object, if you don't, the window will
  // be closed automatically when the JavaScript object is garbage collected.
  static mainWindow: Electron.BrowserWindow;
  static application: Electron.App;
  static BrowserWindow;

  public static isDevelopmentMode() {
    const isEnvironmentSet: boolean = 'ELECTRON_IS_DEV' in process.env;
    const getFromEnvironment: boolean =
      parseInt(process.env.ELECTRON_IS_DEV, 10) === 1;

    return isEnvironmentSet ? getFromEnvironment : !environment.production;
  }

  private static onWindowAllClosed() {
    if (process.platform !== 'darwin') {
      App.application.quit();
    }
  }

  private static onClose() {
    // Dereference the window object, usually you would store windows
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    App.mainWindow = null;
  }

  private static onRedirect(event: any, url: string) {
    if (url !== App.mainWindow.webContents.getURL()) {
      // this is a normal external redirect, open it in a new browser window
      event.preventDefault();
      shell.openExternal(url);
    }
  }

  private static onReady() {
    // This method will be called when Electron has finished
    // initialization and is ready to create browser windows.
    // Some APIs can only be used after this event occurs.
    if (rendererAppName) {
      App.initMainWindow();
      if (!App.application.isPackaged) {
        App.mainWindow.webContents.openDevTools();
      }
      App.loadMainWindow();
    }
  }

  private static onActivate() {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (App.mainWindow === null) {
      App.onReady();
    }
  }

  private static initMainWindow() {
    const workAreaSize = screen.getPrimaryDisplay().workAreaSize;
    const width = Math.min(1920, workAreaSize.width || 1920);
    const height = Math.min(1080, workAreaSize.height || 1080);

    // Create the browser window.
    App.mainWindow = new BrowserWindow({
      width: width,
      height: height,
      show: false,
      resizable: true, // Allow resizing
      icon: '../assets/favicon.png',
      title: 'Zo Sync', // Window title
      webPreferences: {
        contextIsolation: true,
        backgroundThrottling: false,
        preload: join(__dirname, 'main.preload.js'),
        nodeIntegration: true, // Allow React to access Node.js APIs
      },
    });

    // const userDataPath = ElectronApp.getPath('userData');
    // const fileName =
    //   process.env[`NX_APP_ENV`] === 'PROD'
    //     ? 'preferences-prod.json'
    //     : 'preferences.json';
    // const preferencesFile = path.join(userDataPath, fileName);
    // JSON.parse(readFileSync(preferencesFile, 'utf8'));

    // Create a custom menu
    const menuTemplate: Electron.MenuItemConstructorOptions[] = [
      {
        label: 'File',
        submenu: [
          {
            label: 'Exit',
            role: 'quit', // Built-in role to quit the app
          },
        ],
      },
      {
        label: 'View',
        submenu: [
          {
            label: 'Toggle DevTools',
            accelerator: 'CmdOrCtrl+I', // Keyboard shortcut
            click: () => {
              App.mainWindow.webContents.toggleDevTools(); // Toggles the DevTools window
            },
          },
          { role: 'reload' }, // Adds a reload option
          // {
          //   label: 'Preferences',
          //   click: () => {
          //     if (existsSync(preferencesFile)) {
          //       shell.openPath(path.dirname(preferencesFile));
          //     } else {
          //       dialog.showMessageBox(App.mainWindow, {
          //         type: 'error',
          //         title: 'Preferences Not Found',
          //         message: `The preferences folder does not exist: ${preferencesFile}`,
          //       });
          //     }
          //   },
          // },
        ],
      },
      {
        label: 'Help',
        submenu: [
          {
            label: 'Learn More',
            click: async () => {
              const { shell } = require('electron'); // Use shell to open external links
              await shell.openExternal('https://zotok.ai');
            },
          },
        ],
      },
    ];

    // Build the menu from the template
    const menu = Menu.buildFromTemplate(menuTemplate);

    // Set the menu for the application
    // Menu.setApplicationMenu(menu);
    App.mainWindow.setMenu(menu);

    App.mainWindow.center();

    // if main window is ready to show, close the splash window and show the main window
    App.mainWindow.once('ready-to-show', () => {
      App.mainWindow.show();
    });

    // handle all external redirects in a new browser window
    // App.mainWindow.webContents.on('will-navigate', App.onRedirect);
    // App.mainWindow.webContents.on('new-window', (event, url, frameName, disposition, options) => {
    //     App.onRedirect(event, url);
    // });

    // Emitted when the window is closed.
    App.mainWindow.on('closed', () => {
      // Dereference the window object, usually you would store windows
      // in an array if your app supports multi windows, this is the time
      // when you should delete the corresponding element.
      App.mainWindow = null;
    });
  }

  private static loadMainWindow() {
    // load the index.html of the app.
    if (!App.application.isPackaged) {
      // if (false) {
      App.mainWindow.loadURL(`http://localhost:${rendererAppPort}/home`);
    } else {
      App.mainWindow.loadURL(
        format({
          pathname: join(__dirname, '..', rendererAppName, 'index.html'),
          protocol: 'file:',
          slashes: true,
        })
      );
    }

    // Install Redux DevTools
    installExtension(REDUX_DEVTOOLS)
      .then((name) => console.log(`Added Extension: ${name}`))
      .catch((err) => console.log('An error occurred: ', err));
  }

  static main(app: Electron.App, browserWindow: typeof BrowserWindow) {
    // we pass the Electron.App object and the
    // Electron.BrowserWindow into this function
    // so this class has no dependencies. This
    // makes the code easier to write tests for

    // Define log file location
    const logFilePath = path.join(app.getPath('userData'), 'app.log');

    // Ensure log file exists
    fs.writeFileSync(logFilePath, '', { flag: 'a' });

    // Override console.log
    const originalConsoleLog = console.log;
    console.log = (...args) => {
      const logMessage = `[${new Date().toISOString()}] ${args.join(' ')}\n`;

      // Write to file
      fs.appendFileSync(logFilePath, logMessage);

      // Print to console as well
      originalConsoleLog(...args);
    };

    console.log('process.env[`NX_APP_ENV`]: ', process.env[`NX_APP_ENV`]);

    const parser = new xml2js.Parser();

    App.BrowserWindow = browserWindow;
    App.application = app;

    App.application.on('window-all-closed', App.onWindowAllClosed); // Quit when all windows are closed.
    App.application.on('ready', App.onReady); // App is ready to load data
    App.application.on('activate', App.onActivate); // App is activated

    ipcMain.handle(
      'getVoucherAlterIds',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('API call started');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          let minAlterId = 0;
          let maxAlterId = 0;

          if (response?.data) {
            parser.parseString(response?.data, (err, result) => {
              if (err) {
                console.error('Error parsing XML:', err);
                return;
              }

              console.log('=====> result: ', result);

              // Navigate to the VOUCHER nodes
              const vouchers =
                result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]
                  ?.VOUCHER;

              if (vouchers) {
                // Extract all ALTERID values
                const alterIds = vouchers?.map((voucher) => {
                  return parseInt(voucher?.ALTERID?.[0]?._, 10);
                });

                console.log('Voucher ALTERID Values:', alterIds);

                // Find the maximum ALTERID
                minAlterId = Math.min(...alterIds);
                maxAlterId = Math.max(...alterIds);

                console.log('Lowest ALTERID:', minAlterId);
                console.log('Highest ALTERID:', maxAlterId);
              }
            });
          }
          return {
            minAlterId,
            maxAlterId,
          };
        } catch (error) {
          console.error('Error fetching vouchers data from Tally:', error);
          return error;
        }
      }
    );

    ipcMain.handle(
      'getVoucherAlterIdsAfter',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('API call started getVoucherAlterIdsAfter');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          let minAlterId = 0;
          let maxAlterId = 0;

          if (response?.data) {
            console.log('data', response?.data);
            parser.parseString(response?.data, (err, result) => {
              if (err) {
                console.error('Error parsing XML:', err);
                return;
              }

              console.log('=====> result: ', result);

              // Navigate to the VOUCHER nodes
              const vouchers =
                result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]
                  ?.VOUCHER;

              if (vouchers) {
                // Extract all ALTERID values
                const alterIds = vouchers?.map((voucher) => {
                  return parseInt(voucher?.ALTERID?.[0]?._, 10);
                });

                console.log('Voucher ALTERID Values:', alterIds);

                // Find the maximum ALTERID
                minAlterId = Math.min(...alterIds);
                maxAlterId = Math.max(...alterIds);

                console.log('Lowest ALTERID:', minAlterId);
                console.log('Highest ALTERID:', maxAlterId);
              }
            });
          }
          return {
            minAlterId,
            maxAlterId,
          };
        } catch (error) {
          console.error('Error fetching vouchers data from Tally:', error);
          return error;
        }
      }
    );

    ipcMain.handle(
      'getVouchers',
      async (event, { hostname, xmlReqData, workspaceId }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          console.log('hostname: ', hostname);
          if (response?.data) {
            parser.parseString(response?.data, (err, result) => {
              if (err) {
                console.error('Error parsing XML:', err);
                return;
              }

              // Navigate to the VOUCHER nodes
              const vouchers =
                result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]
                  ?.VOUCHER;

              // console.log('vouchers: ', vouchers);

              if (vouchers) {
                // Extract all ALTERID values
                const alterIds = vouchers.map((voucher) => {
                  return parseInt(voucher?.ALTERID?.[0]?._, 10);
                });

                console.log('Voucher ALTERID Values:', alterIds);

                // Find the maximum ALTERID
                const maxAlterId = Math.max(...alterIds);
                console.log('Highest ALTERID:', maxAlterId);

                const savedPreferences = loadPreferences();
                console.log('configssss', savedPreferences);

                if (
                  !savedPreferences?.TEMP_VOUCHERS_ALTERID ||
                  !savedPreferences?.TEMP_VOUCHERS_ALTERID[workspaceId] ||
                  savedPreferences?.TEMP_VOUCHERS_ALTERID[workspaceId] <
                    maxAlterId
                ) {
                  savePreferences({
                    ...savedPreferences,
                    TEMP_VOUCHERS_ALTERID: {
                      ...savedPreferences.TEMP_VOUCHERS_ALTERID,
                      [workspaceId]: maxAlterId,
                    },
                  });
                }
              }
            });
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error('Error fetching vouchers data from Tally:', error);
          return error;
        }
      }
    );

    const getLatestAlterIdAndUpdateCustomer = (
      type: string,
      data: any,
      workspaceId: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

        // console.log('result: ', result);

        const ledgerItems =
          result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]?.[type];

        if (ledgerItems) {
          // Extract all ALTERID values and convert to numbers
          const alterIds = ledgerItems?.map((item) => {
            return parseInt(item?.ALTERID?.[0]?._, 10);
          });

          console.log('Product - Customer ALTERID Values:', alterIds);

          // Find the highest ALTERID
          const latestAlterId = Math.max(...alterIds);
          console.log('productAlterid', latestAlterId);

          const savedPreferences = loadPreferences();

          if (
            !savedPreferences?.TEMP_CUSTOMER_ALTERID ||
            !savedPreferences?.TEMP_CUSTOMER_ALTERID[workspaceId] ||
            savedPreferences?.TEMP_CUSTOMER_ALTERID[workspaceId] < latestAlterId
          ) {
            savePreferences({
              ...savedPreferences,
              TEMP_CUSTOMER_ALTERID: {
                ...savedPreferences.TEMP_CUSTOMER_ALTERID,
                [workspaceId]: latestAlterId,
              },
            });
          }
        }
      });
    };

    const getLatestAlterIdAndUpdateProduct = (
      type: string,
      data: any,
      workspaceId: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

        // console.log('result: ', result);

        const stockItems =
          result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]?.[type];

        if (stockItems) {
          // Extract all ALTERID values and convert to numbers
          const alterIds = stockItems?.map((item) => {
            return parseInt(item?.ALTERID?.[0]?._, 10);
          });

          console.log('Product - Customer ALTERID Values:', alterIds);

          // Find the highest ALTERID
          const latestAlterId = Math.max(...alterIds);
          console.log('productAlterid', latestAlterId);

          const savedPreferences = loadPreferences();

          if (
            !savedPreferences?.TEMP_PRODUCT_ALTERID ||
            !savedPreferences?.TEMP_PRODUCT_ALTERID[workspaceId] ||
            savedPreferences?.TEMP_PRODUCT_ALTERID[workspaceId] < latestAlterId
          ) {
            savePreferences({
              ...savedPreferences,
              TEMP_PRODUCT_ALTERID: {
                ...savedPreferences.TEMP_PRODUCT_ALTERID,
                [workspaceId]: latestAlterId,
              },
            });
          }
        }
      });
    };

    const getLatestAlterIdAndUpdateVoucherProduct = (
      type: string,
      data: any,
      workspaceId: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

        // console.log('result: ', result);

        const stockItems =
          result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]?.[type];

        if (stockItems) {
          // Extract all ALTERID values and convert to numbers
          const alterIds = stockItems?.map((item) => {
            return parseInt(item?.ALTERID?.[0]?._, 10);
          });

          console.log('voucher - product ALTERID Values:', alterIds);

          // Find the highest ALTERID
          const latestAlterId = Math.max(...alterIds);
          console.log('voucherProductAlterid', latestAlterId);

          const savedPreferences = loadPreferences();

          if (
            !savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID ||
            !savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID[workspaceId] ||
            savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID[workspaceId] <
              latestAlterId
          ) {
            savePreferences({
              ...savedPreferences,
              TEMP_VOUCHER_PRODUCTS_ALTERID: {
                ...savedPreferences.TEMP_VOUCHER_PRODUCTS_ALTERID,
                [workspaceId]: latestAlterId,
              },
            });
          }
        }
      });
    };

    ipcMain.handle(
      'getCustomers',
      async (event, { hostname, xmlReqData, workspaceId }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling customers');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            getLatestAlterIdAndUpdateCustomer(
              'LEDGER',
              response?.data,
              workspaceId
            );
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error('Error fetching ledger data from Tally:', error);
          return error;
        }
      }
    );

    ipcMain.handle(
      'getStockItems',
      async (event, { hostname, xmlReqData, workspaceId }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling stockitems');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            getLatestAlterIdAndUpdateProduct(
              'STOCKITEM',
              response?.data,
              workspaceId
            );
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error('Error fetching stockitem data from Tally:', error);
          return error;
        }
      }
    );

    ipcMain.handle(
      'getVoucherStockItems',
      async (event, { hostname, xmlReqData, workspaceId }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling getVoucherStockItems');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            getLatestAlterIdAndUpdateVoucherProduct(
              'STOCKITEM',
              response?.data,
              workspaceId
            );
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error('Error fetching stockitem data from Tally:', error);
          return error;
        }
      }
    );

    ipcMain.handle(
      'getTallyVoucherCustomers',
      async (event, { hostname, xmlReqData, workspaceId }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling getTallyVoucherCustomers');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            getLatestAlterIdAndUpdateVoucherCustomers(
              'LEDGER',
              response?.data,
              workspaceId
            );
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error(
            'Error fetching voucher customer data from Tally:',
            error
          );
          return error;
        }
      }
    );

    const getLatestAlterIdAndUpdateVoucherCustomers = (
      type: string,
      data: any,
      workspaceId: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

        // console.log('result: ', result);

        const voucherCustomers =
          result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]?.[type];

        if (voucherCustomers) {
          // Extract all ALTERID values and convert to numbers
          const alterIds = voucherCustomers?.map((item) => {
            return parseInt(item?.ALTERID?.[0]?._, 10);
          });

          console.log('Product - Customer ALTERID Values:', alterIds);

          // Find the highest ALTERID
          const latestAlterId = Math.max(...alterIds);
          console.log('voucherCustomers', latestAlterId);

          const savedPreferences = loadPreferences();

          if (
            !savedPreferences?.TEMP_VOUCHERS_CUSTOMERS_ALTERID ||
            !savedPreferences?.TEMP_VOUCHERS_CUSTOMERS_ALTERID[workspaceId] ||
            savedPreferences?.TEMP_VOUCHERS_CUSTOMERS_ALTERID[workspaceId] <
              latestAlterId
          ) {
            savePreferences({
              ...savedPreferences,
              TEMP_VOUCHERS_CUSTOMERS_ALTERID: {
                ...savedPreferences.TEMP_VOUCHERS_CUSTOMERS_ALTERID,
                [workspaceId]: latestAlterId,
              },
            });
          }
        }
      });
    };

    ipcMain.handle('getCompanies', async (event, { hostname, xmlReqData }) => {
      if (!xmlReqData) {
        return;
      }
      try {
        const response = await axios.post(hostname, xmlReqData, {
          headers: {
            'Content-Type': 'application/xml',
          },
        });

        if (response?.data) {
          return {
            data: response?.data,
            preferencesFilePath: preferencesFile,
          };
        }

        return null;
      } catch (error) {
        console.error('Error fetching companies data from Tally:', error);
        return error;
      }
    });

    ipcMain.handle(
      'getActiveCompanies',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error(
            'Error fetching Active Companies data from Tally:',
            error
          );
          return error;
        }
      }
    );

    ipcMain.handle('getInvoices', async (event, { hostname, xmlReqData }) => {
      if (!xmlReqData) {
        return;
      }
      try {
        console.log('calling invoices');
        const response = await axios.post(hostname, xmlReqData, {
          headers: {
            'Content-Type': 'application/xml',
          },
        });

        if (response?.data) {
          return response?.data;
        }

        return null;
      } catch (error) {
        console.error(
          'Error fetching Active Companies data from Tally:',
          error
        );
        return error;
      }
    });

    ipcMain.handle(
      'gettallySalesOrderInsert',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling sales order');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error(
            'Error fetching Active Companies data from Tally:',
            error
          );
          return error;
        }
      }
    );

    ipcMain.handle(
      'getTallySalesOrderVoucher',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling sales order');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error(
            'Error fetching Active Companies data from Tally:',
            error
          );
          return error;
        }
      }
    );

    ipcMain.handle(
      'getCustomerGroups',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling customer group');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error(
            'Error fetching Active Companies data from Tally:',
            error
          );
          return error;
        }
      }
    );

    // Handler for folder selection
    ipcMain.handle('selectFolder', async () => {
      const savedPreferences = loadPreferences();
      let lastFolderPath = savedPreferences?.settings?.folderPath;
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
        defaultPath: lastFolderPath || app.getPath('documents'),
      });

      if (result.canceled) {
        return { success: false, folderPath: null };
      }

      lastFolderPath = result.filePaths[0];
      return { success: true, folderPath: result.filePaths[0] };
    });

    ipcMain.handle('selectSalesFolder', async () => {
      const savedPreferences = loadPreferences();
      let lastSalesFolderPath = savedPreferences?.settings?.salesFolderPath;
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
        defaultPath: lastSalesFolderPath || app.getPath('desktop'),
      });

      if (result.canceled) {
        return { success: false, salesFolderPath: null };
      }

      lastSalesFolderPath = result.filePaths[0];
      return { success: true, salesFolderPath: result.filePaths[0] };
    });

    ipcMain.handle('selectInvoicedFolder', async () => {
      const savedPreferences = loadPreferences();
      let lastInvoicedFolderPath =
        savedPreferences?.settings?.invoicedFolderPath;
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
        defaultPath: lastInvoicedFolderPath || app.getPath('desktop'),
      });

      if (result.canceled) {
        return { success: false, invoicedFolderPath: null };
      }

      lastInvoicedFolderPath = result.filePaths[0];
      return { success: true, invoicedFolderPath: result.filePaths[0] };
    });

    ipcMain.handle('selectInvoicedFolderCustom', async () => {
      const savedPreferences = loadPreferences();
      let lastInvoicedFolderPathCustom =
        savedPreferences?.settings?.invoicedFolderPathCustom;
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
        defaultPath: lastInvoicedFolderPathCustom || app.getPath('desktop'),
      });

      if (result.canceled) {
        return { success: false, invoicedFolderPathCustom: null };
      }

      lastInvoicedFolderPathCustom = result.filePaths[0];
      return { success: true, invoicedFolderPathCustom: result.filePaths[0] };
    });

    ipcMain.handle('getLocalInvoiceFiles', async (event, { folderPath }) => {
      console.log('folderPath: ', folderPath);
      try {
        const allFiles = readdirSync(folderPath);
        const validFiles = [];

        for (const file of allFiles) {
          const extension = file.split('.').pop()?.toLowerCase();
          if (!['pdf', 'jpg', 'jpeg', 'png'].includes(extension)) continue;

          validFiles.push(file);
        }

        console.log('Filtered files: ', validFiles);

        if (validFiles.length === 0) {
          return {
            success: false,
            message:
              'No matching PDF/JPG/PNG files found in the selected folder.',
            files: null,
          };
        }

        const processedFiles = await Promise.all(
          validFiles.map(async (file) => {
            const fullPath = path.join(folderPath, file);
            try {
              const blob = await convertToBlob(fullPath);
              const base64Content = await blobToBase64(blob);

              const ext = path.extname(file).toLowerCase();
              const fileType =
                {
                  '.pdf': 'application/pdf',
                  '.jpg': 'image/jpeg',
                  '.jpeg': 'image/jpeg',
                  '.png': 'image/png',
                }[ext] || 'application/octet-stream';

              return {
                fileName: file,
                base64Content,
                fileType,
              };
            } catch (error) {
              console.error('Error processing file:', file, error);
              return null;
            }
          })
        );

        return {
          success: true,
          message: 'Files processed and uploaded successfully.',
          files: processedFiles.filter((f) => f !== null),
        };
      } catch (error) {
        console.error('Error reading folder:', error);
        return {
          success: false,
          message: `An error occurred: ${error.message}`,
          files: null,
        };
      }
    });

    ipcMain.handle('getLocalFiles', async (event, { folderPath }) => {
      console.log('folderPath: ', folderPath);
      try {
        const allFiles = readdirSync(folderPath);
        const validFiles = [];

        const savedPreferences = loadPreferences();
        const {
          isSyncCustomer,
          isSyncProducts,
          isSyncPriceList,
          isSyncInvoices,
          isSyncLedger,
          isAll,
        } = savedPreferences?.settings || {};

        const masterSyncMap = {
          CUSTOMER_MASTER: isSyncCustomer,
          PRODUCT_MASTER: isSyncProducts,
          PRICE_LIST: isSyncPriceList,
          INVOICE_INBOUND: isSyncInvoices,
          LEDGER_DETAILS: isSyncLedger,
        };

        for (const file of allFiles) {
          const extension = file.split('.').pop()?.toLowerCase();
          if (!['csv', 'xls', 'xlsx'].includes(extension)) continue;

          let shouldIncludeFile = isAll;

          if (!isAll) {
            const isCustomerFile = /customer/i.test(file);
            const isProductFile = /product/i.test(file);
            const isPriceListFile = /pricelist/i.test(file);
            const isInvoiceFile = /invoice/i.test(file);
            const isLedgerFile = /ledger/i.test(file);

            shouldIncludeFile =
              (masterSyncMap['CUSTOMER_MASTER'] && isCustomerFile) ||
              (masterSyncMap['PRODUCT_MASTER'] && isProductFile) ||
              (masterSyncMap['PRICE_LIST'] && isPriceListFile) ||
              (masterSyncMap['INVOICE_INBOUND'] && isInvoiceFile) ||
              (masterSyncMap['LEDGER_DETAILS'] && isLedgerFile);
          }

          if (!shouldIncludeFile) continue;

          validFiles.push(file);
        }

        console.log('Filtered files: ', validFiles);

        if (validFiles.length === 0) {
          return {
            success: false,
            message: 'No matching files found in the selected folder.',
            files: null,
          };
        }

        const temp = await Promise.all(
          validFiles.map(async (file) => {
            const uploadedFile = path.join(folderPath, file);
            console.log('Processing file: ', file);

            try {
              const blob = await convertToBlob(uploadedFile);
              const base64Content = await blobToBase64(blob);
              console.log('Blob: ', blob);

              const ext = path.extname(file);
              const fileType =
                ext === '.csv'
                  ? 'text/csv'
                  : ext === '.xls' || ext === '.xlsx'
                  ? 'application/vnd.ms-excel'
                  : 'unknown';

              return {
                fileName: file,
                base64Content,
                fileType,
              };
            } catch (error) {
              console.error('Error creating blob:', error);
              return null;
            }
          })
        );

        return {
          success: true,
          message: 'Files processed and uploaded successfully.',
          files: temp.filter((file) => file !== null),
        };
      } catch (error) {
        console.error('Error processing files:', error);
        return {
          success: false,
          message: `An error occurred: ${error.message}`,
          files: null,
        };
      }
    });

    ipcMain.handle('moveLocalFiles', async (event, { folderPath }) => {
      try {
        const savedPreferences = loadPreferences();
        const filters = {
          isSyncCustomer: savedPreferences?.settings?.isSyncCustomer,
          isSyncProducts: savedPreferences?.settings?.isSyncProducts,
          isSyncPriceList: savedPreferences?.settings?.isSyncPriceList,
          isSyncInvoices: savedPreferences?.settings?.isSyncInvoices,
          isSyncLedger: savedPreferences?.settings?.isSyncLedger,
          isAll: savedPreferences?.settings?.isAll,
        };

        let files = readdirSync(folderPath).filter((file) =>
          ['.csv', '.xls', '.xlsx'].some((ext) => file.endsWith(ext))
        );

        if (files.length === 0) {
          return {
            success: false,
            message:
              'No supported files (CSV, XLS, XLSX) found in the selected folder.',
          };
        }

        if (!filters.isAll) {
          const keywordsMap = {
            isSyncCustomer: ['customer', 'customers'],
            isSyncProducts: ['product', 'products'],
            isSyncPriceList: ['pricelist', 'pricelists'],
            isSyncInvoices: ['invoice', 'invoices'],
            isSyncLedger: ['ledger', 'ledgers'],
          };

          files = files.filter((file) => {
            return Object.entries(keywordsMap).some(([filterKey, keywords]) => {
              return (
                filters[filterKey] &&
                keywords.some((kw) => file.toLowerCase().includes(kw))
              );
            });
          });
        }

        if (files.length === 0) {
          return {
            success: false,
            message: 'No files matched the selected filters.',
          };
        }

        const backupFolder = path.join(folderPath, 'backup');
        if (!existsSync(backupFolder)) {
          mkdirSync(backupFolder);
        }

        for (const file of files) {
          const filePath = path.join(folderPath, file);

          const now = new Date();
          const timestamp =
            `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
              2,
              '0'
            )}-${String(now.getDate()).padStart(2, '0')}` +
            `_${String(now.getHours()).padStart(2, '0')}-${String(
              now.getMinutes()
            ).padStart(2, '0')}-${String(now.getSeconds()).padStart(
              2,
              '0'
            )}-${String(now.getMilliseconds()).padStart(3, '0')}`;

          const ext = path.extname(file);
          let baseName = path.basename(file, ext);

          baseName = baseName.replace(
            /_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}-\d{3}$/,
            ''
          );
          console.log('baseName', baseName);

          const newFileName = `${baseName}_${timestamp}${ext}`;
          const newPath = path.join(backupFolder, newFileName);
          console.log('newFileName', newFileName);

          try {
            renameSync(filePath, newPath);
            console.log(`Moved file: ${file} → ${newFileName}`);
            console.log(`Hellloooooo file: ${file} → ${newFileName}`);
          } catch (error) {
            console.error(`Error moving file ${file}:`, error);
          }
        }

        return {
          success: true,
          message: 'Files processed and moved successfully.',
        };
      } catch (error) {
        console.error('Error processing files:', error);
        return {
          success: false,
          message: `An error occurred: ${error.message}`,
        };
      }
    });

    const userDataPath = app.getPath('userData');
    const fileName =
      process.env[`NX_APP_ENV`] === 'PROD'
        ? 'preferences-prod.json'
        : 'preferences.json';
    const preferencesFile = path.join(userDataPath, fileName);

    // Load preferences
    function loadPreferences() {
      try {
        return JSON.parse(readFileSync(preferencesFile, 'utf8'));
      } catch (error) {
        return {}; // Return default preferences if file does not exist
      }
    }

    // Save preferences
    function savePreferences(preferences) {
      console.log('userDataPath: ', userDataPath);
      console.log('preferencesFile: ', preferencesFile);
      writeFileSync(preferencesFile, JSON.stringify(preferences, null, 2));
    }

    // Listen for IPC events
    ipcMain.handle('getPreferences', () => loadPreferences());
    ipcMain.handle('setPreferences', (event, preferences) => {
      savePreferences(preferences);
      initializeSyncJob();
      initializeSyncNowJob();
      initializeTallySalesOrderSync();
      initializeCustomSalesOrderSync();
      initializeUploads3();
      initializeUploads3Custom();
      return true;
    });

    ipcMain.handle('setAlterId1', (event, { workspaceId }) => {
      console.log('called setAlterId');
      const savedPreferences = loadPreferences();

      console.log('savedPreferences: ', savedPreferences);

      if (
        savedPreferences?.TEMP_PRODUCT_ALTERID &&
        savedPreferences?.TEMP_PRODUCT_ALTERID[workspaceId]
      ) {
        console.log(
          'savedPreferences?.TEMP_PRODUCT_ALTERID: ',
          savedPreferences?.TEMP_PRODUCT_ALTERID
        );
        savePreferences({
          ...savedPreferences,
          PRODUCT_ALTERID: {
            ...savedPreferences.PRODUCT_ALTERID,
            [workspaceId]: savedPreferences?.TEMP_PRODUCT_ALTERID[workspaceId],
          },
        });
      }
    });
    ipcMain.handle('setAlterId2', (event, { workspaceId }) => {
      console.log('called setAlterId');
      const savedPreferences = loadPreferences();
      if (
        savedPreferences?.TEMP_VOUCHERS_ALTERID &&
        savedPreferences?.TEMP_VOUCHERS_ALTERID[workspaceId]
      ) {
        console.log(
          'savedPreferences?.TEMP_VOUCHERS_ALTERID: ',
          savedPreferences?.TEMP_VOUCHERS_ALTERID
        );
        savePreferences({
          ...savedPreferences,
          VOUCHERS_ALTERID: {
            ...savedPreferences.VOUCHERS_ALTERID,
            [workspaceId]: savedPreferences?.TEMP_VOUCHERS_ALTERID[workspaceId],
          },
        });
      }
    });

    ipcMain.handle('setAlterId3', (event, { workspaceId }) => {
      console.log('called setAlterId');
      const savedPreferences = loadPreferences();

      console.log('savedPreferences: ', savedPreferences);

      if (
        savedPreferences?.TEMP_CUSTOMER_ALTERID &&
        savedPreferences?.TEMP_CUSTOMER_ALTERID[workspaceId]
      ) {
        console.log(
          'savedPreferences?.TEMP_CUSTOMER_ALTERID: ',
          savedPreferences?.TEMP_CUSTOMER_ALTERID
        );
        savePreferences({
          ...savedPreferences,
          CUSTOMER_ALTERID: {
            ...savedPreferences.CUSTOMER_ALTERID,
            [workspaceId]: savedPreferences?.TEMP_CUSTOMER_ALTERID[workspaceId],
          },
        });
      }
    });

    ipcMain.handle('setAlterId4', (event, { workspaceId }) => {
      console.log('called setAlterId4');
      const savedPreferences = loadPreferences();

      console.log('savedPreferences: ', savedPreferences);

      if (
        savedPreferences?.TEMP_VOUCHERS_CUSTOMERS_ALTERID &&
        savedPreferences?.TEMP_VOUCHERS_CUSTOMERS_ALTERID[workspaceId]
      ) {
        console.log(
          'savedPreferences?.VOUCHERS_CUSTOMERS_ALTERID: ',
          savedPreferences?.TEMP_VOUCHERS_CUSTOMERS_ALTERID
        );
        savePreferences({
          ...savedPreferences,
          VOUCHERS_CUSTOMERS_ALTERID: {
            ...savedPreferences.VOUCHERS_CUSTOMERS_ALTERID,
            [workspaceId]:
              savedPreferences?.TEMP_VOUCHERS_CUSTOMERS_ALTERID[workspaceId],
          },
        });
      }
    });

    ipcMain.handle('setAlterId5', (event, { workspaceId }) => {
      console.log('called setAlterId5');
      const savedPreferences = loadPreferences();

      console.log('savedPreferences: ', savedPreferences);

      if (
        savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID &&
        savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID[workspaceId]
      ) {
        console.log(
          'savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID: ',
          savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID
        );
        savePreferences({
          ...savedPreferences,
          VOUCHER_PRODUCTS_ALTERID: {
            ...savedPreferences.VOUCHER_PRODUCTS_ALTERID,
            [workspaceId]:
              savedPreferences?.TEMP_VOUCHER_PRODUCTS_ALTERID[workspaceId],
          },
        });
      }
    });

    ipcMain.handle('setDate', () => {
      console.log('called setDate');
      const savedPreferences = loadPreferences();

      console.log('savedPreferences: ', savedPreferences);

      savePreferences({
        ...savedPreferences,
        settings: {
          ...savedPreferences.settings,
          voucherCustomerStartDate: new Date()
            .toISOString()
            .split('T')[0]
            .replace(/-/g, ''),
        },
      });
    });

    ipcMain.handle('setDateVoucherProduct', () => {
      console.log('called setDateVoucherProduct');
      const savedPreferences = loadPreferences();

      console.log('savedPreferences: ', savedPreferences);

      savePreferences({
        ...savedPreferences,
        settings: {
          ...savedPreferences.settings,
          voucherProductStartDate: new Date()
            .toISOString()
            .split('T')[0]
            .replace(/-/g, ''),
        },
      });
    });

    ipcMain.handle('logCompany', (event, checkCompanyName) => {
      console.log('Changed company Name', checkCompanyName);
    });

    function getCurrentISTTime(): string {
      return moment().tz('Asia/Kolkata').format('YYYY-MM-DD HH:mm:ss');
    }

    let currentCronJob: CronJob | null = null;
    let currentCronJobSyncNow: CronJob | null = null;
    let currentCronJobTallySalesOrder: CronJob | null = null;
    let currentCronJobCustomSalesOrder: CronJob | null = null;
    let currentCronJobUploadS3: CronJob | null = null;
    let curretnCronJobUploadS3Custom: CronJob | null = null;
    let executionCount = 0;
    let isCronRunning = false;

    function initializeSyncJob() {
      try {
        const savedPreferencesConfig = loadPreferences();
        console.log('Config loaded:', savedPreferencesConfig);
        console.log('Sync job triggered');
        console.log('Current cron job:', currentCronJob);

        if (
          savedPreferencesConfig?.settings?.syncType === 'Automatic Sync' &&
          savedPreferencesConfig?.userData?.selectedErpType === 'TALLY' &&
          savedPreferencesConfig?.settings?.frequency > 0
        ) {
          const frequency = savedPreferencesConfig.settings.frequency;
          initializeCronJobs(frequency, frequency);
        } else {
          if (currentCronJob) {
            console.log('Clearing existing cron job for Tally');
            currentCronJob.stop();
            currentCronJob = null;
            isCronRunning = false;
          }
        }

        console.log(
          'Updated cron job:',
          currentCronJob,
          '| Is Running:',
          isCronRunning
        );
      } catch (error) {
        console.error('Error in initializeSyncJob:', error);
      }
    }

    function initializeCronJobs(
      frequencyInMinutes: number,
      frequencyInHours: number
    ) {
      try {
        const isProd = process.env['NX_APP_ENV'] === 'PROD';
        const cronExpression = isProd
          ? `0 */${frequencyInHours} * * *`
          : `*/${frequencyInMinutes} * * * *`;

        console.log(
          `Initializing cron job with frequency: ${
            isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
          } for Tally`
        );

        if (currentCronJob) {
          console.log('Stopping existing cron job before scheduling a new one');
          currentCronJob.stop();
          currentCronJob = null;
          isCronRunning = false;
        }

        currentCronJob = new CronJob(cronExpression, () => {
          try {
            executionCount++;
            const nowIST = new Date().toLocaleString('en-IN', {
              timeZone: 'Asia/Kolkata',
            });

            console.log(
              `Cron job executed at (IST): ${nowIST} | Execution count: ${executionCount}`
            );
            console.log(
              `Cron job triggered every ${
                isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
              } for Tally`
            );

            isCronRunning = true;
            notifyRendererToSyncData();
          } catch (error) {
            console.error('Error in cron job execution:', error);
            isCronRunning = false;
          }
        });

        console.log(
          `Scheduled new cron job with cron expression: ${cronExpression}  at ${getCurrentISTTime()}`
        );
        currentCronJob.start();
        isCronRunning = true;
      } catch (error) {
        console.error('Error while initializing cron job:', error);
      }
    }

    // Function to check if the cron job is running
    function isCronJobActive() {
      return isCronRunning;
    }
    console.log('Cron job active status:', isCronJobActive());

    function notifyRendererToSyncData() {
      try {
        const mainWindow = App.mainWindow;
        if (mainWindow && mainWindow.webContents) {
          mainWindow.webContents.send('sync-data', false);
          console.log('sync-data event sent to renderer');
        } else {
          console.warn('Main window not found or not available!');
        }
      } catch (error) {
        console.error('Error while sending sync-data event:', error);
      }
    }

    function initializeTallySalesOrderSync() {
      try {
        const savedPreferencesConfig = loadPreferences();
        console.log('Config loaded:', savedPreferencesConfig);
        console.log('Sync job triggered at:', getCurrentISTTime());

        if (
          savedPreferencesConfig.settings.syncType === 'Automatic Sync' &&
          savedPreferencesConfig.userData.selectedErpType === 'TALLY' &&
          savedPreferencesConfig.settings.frequency > 0 &&
          savedPreferencesConfig.settings.isSalesOrder === true
        ) {
          const frequency = savedPreferencesConfig.settings.frequency;
          setupTallySalesOrderCronJob(frequency, frequency);
        } else {
          if (currentCronJobTallySalesOrder) {
            console.log('Clearing existing cron job for Tally Sales Order');
            currentCronJobTallySalesOrder.stop();
            currentCronJobTallySalesOrder = null;
          }
        }
      } catch (error) {
        console.error('Error in initializeTallySalesOrderSync:', error);
      }
    }
    function setupTallySalesOrderCronJob(
      frequencyInMinutes: number,
      frequencyInHours: number
    ) {
      try {
        const isProd = process.env['NX_APP_ENV'] === 'PROD';
        const cronExpression = isProd
          ? `0 */${frequencyInHours} * * *`
          : `*/${frequencyInMinutes} * * * *`;

        if (currentCronJobTallySalesOrder) {
          console.log(
            'Stopping existing cron job before scheduling a new one for Tally Sales Order'
          );
          currentCronJobTallySalesOrder.stop();
          currentCronJobTallySalesOrder = null;
        }

        currentCronJobTallySalesOrder = new CronJob(
          cronExpression,
          () => {
            console.log(
              `Cron job executed at: ${getCurrentISTTime()} | Every ${
                isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
              } for Tally Sales Order`
            );
            triggerTallySalesOrderSync();
          },
          null,
          true
        );

        console.log(
          `Scheduled new cron job with cron expression: ${cronExpression} for Tally Sales Order`
        );
      } catch (error) {
        console.error(
          'Error while setting up cron job for Tally Sales Order:',
          error
        );
      }
    }

    function triggerTallySalesOrderSync() {
      try {
        const mainWindow = App.mainWindow;
        if (mainWindow && mainWindow.webContents) {
          mainWindow.webContents.send('sync-tallySalesOrder', {
            message: 'Sync sales order event triggered!',
          });
          console.log('Sync event sent to renderer at:', getCurrentISTTime());
        } else {
          console.warn('Main window not found or not available!');
        }
      } catch (error) {
        console.error('Error while sending sync-tallySalesOrder event:', error);
      }
    }

    function initializeCustomSalesOrderSync() {
      const savedPreferencesConfig = loadPreferences();

      if (
        savedPreferencesConfig.settings.syncType === 'Automatic Sync' &&
        savedPreferencesConfig.userData.selectedErpType === 'CUSTOM' &&
        savedPreferencesConfig.settings.frequency > 0 &&
        savedPreferencesConfig.settings.isSalesOrder === true
      ) {
        const frequency = savedPreferencesConfig.settings.frequency;
        setupCustomSalesOrderCronJob(frequency, frequency);
      } else {
        if (currentCronJobCustomSalesOrder) {
          console.log('Clearing existing cron job for Custom Sales Order');
          currentCronJobCustomSalesOrder.stop();
          currentCronJobCustomSalesOrder = null;
        }
      }
    }

    function setupCustomSalesOrderCronJob(
      frequencyInMinutes: number,
      frequencyInHours: number
    ) {
      const isProd = process.env['NX_APP_ENV'] === 'PROD';
      const cronExpression = isProd
        ? `0 */${frequencyInHours} * * *`
        : `*/${frequencyInMinutes} * * * *`;

      if (currentCronJobCustomSalesOrder) {
        console.log(
          'Stopping existing cron job before scheduling a new one for Custom Sales Order'
        );
        currentCronJobCustomSalesOrder.stop();
        currentCronJobCustomSalesOrder = null;
      }

      currentCronJobCustomSalesOrder = new CronJob(
        cronExpression,
        () => {
          console.log(
            `Cron job triggered every ${
              isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
            } for Custom Sales Order`
          );
          triggerCustomSalesOrderSync();
        },
        null,
        true
      );

      console.log(
        `Scheduled new cron job with cron expression: ${cronExpression} for Custom Sales Order`
      );
    }

    function triggerCustomSalesOrderSync() {
      const mainWindow = App.mainWindow;
      if (mainWindow && mainWindow.webContents) {
        mainWindow.webContents.send('sync-customSalesOrder', {
          message: 'Sync sales order event triggered!',
        });
      } else {
        console.error('Main window not found!');
      }
    }

    function initializeSyncNowJob() {
      const savedPreferencesconfig = loadPreferences();
      console.log('Configs:', savedPreferencesconfig);

      if (
        savedPreferencesconfig.settings.syncType === 'Automatic Sync' &&
        savedPreferencesconfig.userData.selectedErpType === 'CUSTOM' &&
        savedPreferencesconfig.settings.frequency > 0 &&
        savedPreferencesconfig.settings.folderPath
      ) {
        const frequency = savedPreferencesconfig.settings.frequency;
        initializeCronJobsSyncNow(frequency, frequency);
      } else {
        if (currentCronJobSyncNow) {
          console.log('Clearing existing cron job for Custom');
          currentCronJobSyncNow.stop();
          currentCronJobSyncNow = null;
        }
      }
    }

    function initializeCronJobsSyncNow(
      frequencyInMinutes: number,
      frequencyInHours: number
    ) {
      const isProd = process.env['NX_APP_ENV'] === 'PROD';
      const cronExpression = isProd
        ? `0 */${frequencyInHours} * * *`
        : `*/${frequencyInMinutes} * * * *`;

      if (currentCronJobSyncNow) {
        console.log(
          'Stopping existing cron job before scheduling a new one for Custom'
        );
        currentCronJobSyncNow.stop();
        currentCronJobSyncNow = null;
      }

      currentCronJobSyncNow = new CronJob(
        cronExpression,
        () => {
          console.log(
            `Cron job triggered every ${
              isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
            } for Custom`
          );
          notifyRendererToSyncNow();
        },
        null,
        true
      );

      console.log(
        `Scheduled new cron job with cron expression: ${cronExpression} for Custom`
      );
    }

    function notifyRendererToSyncNow() {
      const mainWindow = App.mainWindow;
      if (mainWindow && mainWindow.webContents) {
        mainWindow.webContents.send('sync-now', {
          message: 'Sync data event triggered!',
        });
      } else {
        console.error('Main window not found!');
      }
    }

    function initializeUploads3() {
      try {
        const savedPreferencesConfig = loadPreferences();
        console.log('Config loaded:', savedPreferencesConfig);
        console.log('Sync job triggered');
        console.log('Current cron job:', currentCronJobUploadS3);

        if (
          savedPreferencesConfig?.settings?.syncType === 'Automatic Sync' &&
          savedPreferencesConfig?.userData?.selectedErpType === 'TALLY' &&
          savedPreferencesConfig?.settings?.frequency > 0 &&
          savedPreferencesConfig?.settings?.isInvoicedDocuments === true
        ) {
          const frequency = savedPreferencesConfig.settings.frequency;
          initializeCronJobsss(frequency, frequency);
        } else {
          if (currentCronJobUploadS3) {
            console.log('Clearing existing cron job for Tally invoice upload');
            currentCronJobUploadS3.stop();
            currentCronJobUploadS3 = null;
            isCronRunning = false;
          }
        }

        console.log(
          'Updated cron job:',
          currentCronJobUploadS3,
          '| Is Running:',
          isCronRunning
        );
      } catch (error) {
        console.error('Error in initializeSyncJob:', error);
      }
    }

    function initializeCronJobsss(
      frequencyInMinutes: number,
      frequencyInHours: number
    ) {
      try {
        const isProd = process.env['NX_APP_ENV'] === 'PROD';
        const cronExpression = isProd
          ? `0 */${frequencyInHours} * * *`
          : `*/${frequencyInMinutes} * * * *`;

        console.log(
          `Initializing cron job with frequency: ${
            isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
          } for Tally invoice upload`
        );

        if (currentCronJobUploadS3) {
          console.log('Stopping existing cron job before scheduling a new one');
          currentCronJobUploadS3.stop();
          currentCronJobUploadS3 = null;
          isCronRunning = false;
        }

        currentCronJobUploadS3 = new CronJob(cronExpression, () => {
          try {
            executionCount++;
            const nowIST = new Date().toLocaleString('en-IN', {
              timeZone: 'Asia/Kolkata',
            });

            console.log(
              `Cron job executed at (IST): ${nowIST} | Execution count: ${executionCount}`
            );
            console.log(
              `Cron job triggered every ${
                isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
              } for Tally invoice upload`
            );

            isCronRunning = true;
            notifyRendererToSyncUploadS3();
          } catch (error) {
            console.error('Error in cron job execution:', error);
            isCronRunning = false;
          }
        });

        console.log(
          `Scheduled new cron job with cron expression: ${cronExpression}  at ${getCurrentISTTime()}`
        );
        currentCronJobUploadS3.start();
        isCronRunning = true;
      } catch (error) {
        console.error('Error while initializing cron job:', error);
      }
    }

    // Function to check if the cron job is running
    function isCronJobActiveUploadS3() {
      return isCronRunning;
    }
    console.log('Cron job active status:', isCronJobActiveUploadS3());

    function notifyRendererToSyncUploadS3() {
      try {
        const mainWindow = App.mainWindow;
        if (mainWindow && mainWindow.webContents) {
          mainWindow.webContents.send('sync-uploads3', false);
          console.log('sync-uploads3 event sent to renderer');
        } else {
          console.warn('Main window not found or not available!');
        }
      } catch (error) {
        console.error('Error while sending sync-uploads3 event:', error);
      }
    }

    function initializeUploads3Custom() {
      try {
        const savedPreferencesConfig = loadPreferences();
        console.log('Config loaded:', savedPreferencesConfig);
        console.log('Sync job triggered');
        console.log('Current cron job:', curretnCronJobUploadS3Custom);

        if (
          savedPreferencesConfig?.settings?.syncType === 'Automatic Sync' &&
          savedPreferencesConfig?.userData?.selectedErpType === 'CUSTOM' &&
          savedPreferencesConfig?.settings?.frequency > 0 &&
          savedPreferencesConfig?.settings?.isInvoicedDocumentCustom === true
        ) {
          const frequency = savedPreferencesConfig.settings.frequency;
          initializeCronJobS3Custom(frequency, frequency);
        } else {
          if (curretnCronJobUploadS3Custom) {
            console.log('Clearing existing cron job for Tally invoice upload');
            curretnCronJobUploadS3Custom.stop();
            curretnCronJobUploadS3Custom = null;
            isCronRunning = false;
          }
        }

        console.log(
          'Updated cron job:',
          curretnCronJobUploadS3Custom,
          '| Is Running:',
          isCronRunning
        );
      } catch (error) {
        console.error('Error in initializeSyncJob:', error);
      }
    }

    function initializeCronJobS3Custom(
      frequencyInMinutes: number,
      frequencyInHours: number
    ) {
      try {
        const isProd = process.env['NX_APP_ENV'] === 'PROD';
        const cronExpression = isProd
          ? `0 */${frequencyInHours} * * *`
          : `*/${frequencyInMinutes} * * * *`;

        console.log(
          `Initializing cron job with frequency: ${
            isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
          } for custom invoice upload`
        );

        if (curretnCronJobUploadS3Custom) {
          console.log('Stopping existing cron job before scheduling a new one');
          curretnCronJobUploadS3Custom.stop();
          curretnCronJobUploadS3Custom = null;
          isCronRunning = false;
        }

        curretnCronJobUploadS3Custom = new CronJob(cronExpression, () => {
          try {
            executionCount++;
            const nowIST = new Date().toLocaleString('en-IN', {
              timeZone: 'Asia/Kolkata',
            });

            console.log(
              `Cron job executed at (IST): ${nowIST} | Execution count: ${executionCount}`
            );
            console.log(
              `Cron job triggered every ${
                isProd ? `${frequencyInHours} hr` : `${frequencyInMinutes} min`
              } for custom invoice upload`
            );

            isCronRunning = true;
            notifyRendererToSyncUploadS3Custom();
          } catch (error) {
            console.error('Error in cron job execution:', error);
            isCronRunning = false;
          }
        });

        console.log(
          `Scheduled new cron job with cron expression: ${cronExpression}  at ${getCurrentISTTime()}`
        );
        curretnCronJobUploadS3Custom.start();
        isCronRunning = true;
      } catch (error) {
        console.error('Error while initializing cron job:', error);
      }
    }

    // Function to check if the cron job is running
    function isCronJobActiveUploadS3Custom() {
      return isCronRunning;
    }
    console.log('Cron job active status:', isCronJobActiveUploadS3Custom());

    function notifyRendererToSyncUploadS3Custom() {
      try {
        const mainWindow = App.mainWindow;
        if (mainWindow && mainWindow.webContents) {
          mainWindow.webContents.send('sync-CustomUploads3', false);
          console.log('sync-uploads3 event sent to renderer');
        } else {
          console.warn('Main window not found or not available!');
        }
      } catch (error) {
        console.error('Error while sending sync-CustomUploads3 event:', error);
      }
    }

    ipcMain.handle('saveSalesOrdersCSV', async (_event, data) => {
      const savedPreferencesconfig = loadPreferences();
      console.log('savedPreferencesconfiged', savedPreferencesconfig);
      const selectedFolderPath =
        savedPreferencesconfig?.settings?.salesFolderPath;
      const latestAuditLogDate =
        savedPreferencesconfig?.settings?.latestAuditLogDate;
      console.log('SalesselectedFolderPath', selectedFolderPath);

      if (!selectedFolderPath) {
        return { success: false, error: 'No folder selected' };
      }

      try {
        const salesOrderFolderPath = path.join(
          selectedFolderPath,
          'Sales Order'
        );

        if (!fs.existsSync(salesOrderFolderPath)) {
          fs.mkdirSync(salesOrderFolderPath, { recursive: true });
        }

        const worksheet = XLSX.utils.json_to_sheet(data);
        const csvContent = XLSX.utils.sheet_to_csv(worksheet);

        const timestamp = latestAuditLogDate
          ? String(latestAuditLogDate).replace(/[:]/g, '-')
          : '';

        console.log('timestamp', timestamp);
        const temp = timestamp
          ? `SalesOrders_${timestamp}.csv`
          : `SalesOrders.csv`;
        const filePath = path.join(salesOrderFolderPath, temp);

        fs.writeFileSync(filePath, csvContent, 'utf8');

        return { success: true, filePath };
      } catch (error) {
        console.error('Error saving CSV file:', error);
        return { success: false, error: error.message };
      }
    });

    ipcMain.handle(
      'saveSalesOrdersJson',
      async (_event, { syncType, orders }) => {
        try {
          console.log('inside');
          console.log('syncType', syncType);
          console.log('orders', orders);

          const savedPreferencesconfig = loadPreferences();
          const latestDateTimeStamp = savedPreferencesconfig?.settings
            ?.latestAuditLogDate
            ? new Date(
                savedPreferencesconfig?.settings?.latestAuditLogDate > 1e12
                  ? savedPreferencesconfig?.settings?.latestAuditLogDate
                  : savedPreferencesconfig?.settings?.latestAuditLogDate * 1000
              )
                .toISOString()
                .replace('T', '_')
                .replace(/:/g, '-')
                .replace('Z', '')
            : '';

          const userDataPath = app.getPath('userData');
          const salesOrderFolderPath = path.join(
            userDataPath,
            `salesOrderHistory${syncType}`
          );

          if (!fs.existsSync(salesOrderFolderPath)) {
            fs.mkdirSync(salesOrderFolderPath, { recursive: true });
          }

          const jsonFileName = `${latestDateTimeStamp}.json`;
          const jsonFilePath = path.join(salesOrderFolderPath, jsonFileName);
          fs.writeFileSync(
            jsonFilePath,
            JSON.stringify(orders, null, 2),
            'utf8'
          );

          const metaDataFilePath = path.join(
            salesOrderFolderPath,
            'metaData.json'
          );

          let metaData: { timestamp: string }[] = [];
          if (fs.existsSync(metaDataFilePath)) {
            const existingData = fs.readFileSync(metaDataFilePath, 'utf8');
            metaData = JSON.parse(existingData);
          }

          if (
            !metaData.some((entry) => entry.timestamp === latestDateTimeStamp)
          ) {
            metaData.push({ timestamp: latestDateTimeStamp });
          }

          fs.writeFileSync(
            metaDataFilePath,
            JSON.stringify(metaData, null, 2),
            'utf8'
          );

          console.log(`Sales order JSON file saved at: ${jsonFilePath}`);
          console.log(`MetaData JSON file updated at: ${metaDataFilePath}`);

          return { success: true, jsonFilePath, metaDataFilePath };
        } catch (error) {
          console.error('Error saving files:', error);
          return { success: false, error: error.message };
        }
      }
    );

    ipcMain.handle('get-metadata', async (_, erpSystemCode) => {
      try {
        console.log('Fetching metadata for:', erpSystemCode);

        if (!erpSystemCode) return [];

        const userDataPath = app.getPath('userData');
        const metaDataPath = path.join(
          userDataPath,
          `salesOrderHistory${erpSystemCode}`,
          'metaData.json'
        );

        if (!fs.existsSync(metaDataPath)) return [];

        const metaData = JSON.parse(fs.readFileSync(metaDataPath, 'utf-8'));
        return metaData
          .map((entry) => entry.timestamp)
          .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
      } catch (error) {
        console.error('Error reading metadata:', error);
        return [];
      }
    });

    ipcMain.handle('get-sales-data', async (_, timestamp, erpSystemCode) => {
      try {
        console.log(
          'Fetching sales data for:',
          erpSystemCode,
          'Timestamp:',
          timestamp
        );

        if (!erpSystemCode || !timestamp) return [];

        const userDataPath = app.getPath('userData');
        const filePath = path.join(
          userDataPath,
          `salesOrderHistory${erpSystemCode}`,
          `${timestamp}.json`
        );

        console.log('filePath', filePath);

        if (!fs.existsSync(filePath)) return [];

        const fileData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        console.log('fileData', fileData);
        console.log('fileData.orders', fileData.orders);

        return fileData || [];
      } catch (error) {
        console.error('Error fetching sales order data:', error);
        return [];
      }
    });
  }
}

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
import {
  saveVoucherNumbersToFile,
  isVoucherNumberMatching,
} from './helpers/voucher-helpers';
import installExtension, { REDUX_DEVTOOLS } from 'electron-devtools-installer';
import { initLogManager, writeLog } from './logging';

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
            accelerator: 'CmdOrCtrl+T', // Keyboard shortcut
            click: () => {
              App.mainWindow.webContents.toggleDevTools(); // Toggles the DevTools window
            },
          },
          { role: 'reload' }, // Adds a reload option
          { type: 'separator' },
          {
            label: 'Preferences',
            accelerator: 'CmdOrCtrl+P',
            click: () => {
              try {
                console.log('Preferences menu item clicked!');
                const userDataPath = App.application.getPath('userData');
                const fileName = 'preferences.json';
                const preferencesFile = path.join(userDataPath, fileName);
                console.log('Opening preferences file:', preferencesFile);
                shell.openPath(preferencesFile);
              } catch (error) {
                console.error('Error opening preferences file:', error);
                dialog.showMessageBox(App.mainWindow, {
                  type: 'error',
                  title: 'Error Opening Preferences',
                  message: `Could not open preferences file: ${error.message}`,
                });
              }
            },
          },
          {
            label: 'Logs',
            accelerator: 'CmdOrCtrl+L',
            click: () => {
              try {
                console.log('Logs menu item clicked!');
                const userDataPath = ElectronApp.getPath('userData');

                const logManager = initLogManager(userDataPath, 15);
                const logsFolderPath = logManager.getLogsFolder();

                console.log('Opening logs folder:', logsFolderPath);
                shell.openPath(logsFolderPath);
              } catch (error) {
                console.error('Error opening logs folder:', error);
                dialog.showMessageBox(App.mainWindow, {
                  type: 'error',
                  title: 'Error Opening Logs Folder',
                  message: `Could not open logs folder: ${error.message}`,
                });
              }
            },
          },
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
    Menu.setApplicationMenu(menu);
    App.mainWindow.setMenu(menu);

    // Debug: Log menu creation
    console.log('Menu created and set:', menu);
    console.log('Platform:', process.platform);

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

    // Initialize simple log manager
    const logUserDataPath = app.getPath('userData');

    const savedPreferences = loadPreferences();
    const logRotationDays = savedPreferences?.settings?.logRotation || 15;

    const logManager = initLogManager(logUserDataPath, logRotationDays);

    // Override console.log to use simple log rotation
    const originalConsoleLog = console.log;
    console.log = (...args) => {
      const now = new Date();
      const istTime = now.toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const logMessage = `[${istTime}] ${args.join(' ')}\n`;

      // Write to simple log file
      writeLog(logMessage);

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

    function initializeCronJobsOnStartup() {
      try {
        console.log('Initializing cron jobs on app startup...');
        const savedPreferences = loadPreferences();
        initializeStartDate(savedPreferences);
        if (
          savedPreferences?.settings?.syncType === 'Automatic Sync' &&
          savedPreferences?.settings?.frequency > 0
        ) {
          console.log(
            'Found automatic sync configuration, initializing cron jobs...'
          );
          initializeSyncJob();
          initializeTallySalesOrderSync();
          initializeSyncNowJob();
          initializeCustomSalesOrderSync();

          console.log('Cron jobs initialized successfully on startup');
        } else {
          console.log(
            'No automatic sync configuration found or frequency is 0, skipping cron job initialization'
          );
        }
      } catch (error) {
        console.error('Error initializing cron jobs on startup:', error);
      }
    }

    setTimeout(() => {
      initializeCronJobsOnStartup();
    }, 2000);

    ipcMain.handle(
      'getVoucherAlterIds',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) return;

        try {
          console.log('API call started');
          const response = await axios.post(hostname, xmlReqData, {
            headers: { 'Content-Type': 'application/xml' },
          });

          let minAlterId = 0;
          let maxAlterId = 0;

          if (response?.data) {
            const preferences = loadPreferences();
            const startDate = preferences?.settings?.startDate;

            parser.parseString(response.data, (err, result) => {
              if (err) {
                console.error('Error parsing XML:', err);
                return;
              }

              console.log('=====> result: ', result);

              const vouchers =
                result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]
                  ?.VOUCHER;

              if (!vouchers) {
                console.log('No vouchers found in response');
                return;
              }

              console.log('Vouchers found:', vouchers.length);
              console.log('startDate from preferences:', startDate);

              const allAlterIds = vouchers.map((voucher) =>
                parseInt(voucher?.ALTERID?.[0]?._, 10)
              );
              console.log('All ALTERID values:', allAlterIds);

              let filteredVouchers = vouchers.filter((voucher) => {
                const voucherDate = voucher?.DATE?.[0]?._ || voucher?.DATE?.[0];
                return voucherDate === startDate;
              });
              console.log(
                'Vouchers with exact startDate:',
                filteredVouchers.length
              );

              if (!filteredVouchers.length) {
                const allDates = vouchers
                  .map((voucher) => voucher?.DATE?.[0]?._ || voucher?.DATE?.[0])
                  .filter((date, idx, arr) => arr.indexOf(date) === idx)
                  .sort();

                console.log('All available dates:', allDates);
                console.log('Looking for date >=', startDate);

                const closestDate = allDates.find((date) => date >= startDate);

                if (closestDate) {
                  console.log('Found closest date:', closestDate);
                  filteredVouchers = vouchers.filter((voucher) => {
                    const voucherDate =
                      voucher?.DATE?.[0]?._ || voucher?.DATE?.[0];
                    return voucherDate === closestDate;
                  });
                } else {
                  console.log('No date found >= startDate');
                }
              }

              if (filteredVouchers.length) {
                const filteredAlterIds = filteredVouchers.map((voucher) =>
                  parseInt(voucher?.ALTERID?.[0]?._, 10)
                );
                console.log(
                  'Filtered Voucher ALTERID Values:',
                  filteredAlterIds
                );

                minAlterId = Math.min(...allAlterIds);
                maxAlterId = Math.max(...allAlterIds);
                console.log('Minimum ALTERID from all vouchers:', minAlterId);
                console.log('Highest ALTERID from all vouchers:', maxAlterId);
              } else {
                console.log(
                  'No vouchers found for any date >= startDate:',
                  startDate
                );
                // Both minAlterId and maxAlterId remain 0 when no data found
                console.log('Setting both minAlterId and maxAlterId to 0');
              }
            });
          }

          return { minAlterId, maxAlterId };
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
          const savedPreferences = loadPreferences();
          const currentCompanyName = savedPreferences?.settings?.companyName;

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

              if (vouchers) {
                // Extract all ALTERID values
                const alterIds = vouchers.map((voucher) => {
                  return parseInt(voucher?.ALTERID?.[0]?._, 10);
                });

                console.log('Voucher ALTERID Values:', alterIds);

                // Find the maximum ALTERID
                const maxAlterId = Math.max(...alterIds);
                console.log('Highest ALTERID:', maxAlterId);

                const currentCompany = savedPreferences?.settings?.companyName;
                const currentCompanyName =
                  savedPreferences?.settings?.companyName;

                const voucherNumbers = vouchers.map((voucher) => {
                  return voucher?.VOUCHERNUMBER?.[0] || voucher?.VOUCHERNUMBER;
                });
                const extractedVoucherNumbers = voucherNumbers.filter(Boolean);

                saveVoucherNumbersToFile(
                  extractedVoucherNumbers,
                  currentCompanyName,
                  app.getPath('userData')
                );

                const targetCompanyName =
                  savedPreferences?.settings?.companyNamePrev ||
                  currentCompanyName;
                const companies = Array.isArray(
                  savedPreferences?.settings?.companies
                )
                  ? savedPreferences.settings.companies
                  : [];

                if (targetCompanyName && companies.length) {
                  let preferencesUpdated = false;
                  const updatedCompanies = companies.map((company) => {
                    if (company?.name !== targetCompanyName) {
                      return company;
                    }
                    const existingMapping = company?.alterIds?.mapping || {};
                    const existingTempAlterId =
                      existingMapping?.temp_vouchers_alterid;

                    if (
                      existingTempAlterId !== undefined &&
                      existingTempAlterId !== null &&
                      Number(existingTempAlterId) >= maxAlterId
                    ) {
                      return company;
                    }

                    preferencesUpdated = true;
                    return {
                      ...company,
                      alterIds: {
                        ...company?.alterIds,
                        mapping: {
                          ...existingMapping,
                          temp_vouchers_alterid: maxAlterId,
                        },
                      },
                    };
                  });

                  if (preferencesUpdated) {
                    const cleanedPreferences = { ...savedPreferences };
                    delete cleanedPreferences.VOUCHERS_ALTERID;
                    delete cleanedPreferences.TEMP_VOUCHERS_ALTERID;

                    savePreferences({
                      ...cleanedPreferences,
                      settings: {
                        ...(cleanedPreferences.settings || {}),
                        companies: updatedCompanies,
                      },
                    });
                  }
                }
              } else {
                saveVoucherNumbersToFile(
                  [],
                  currentCompanyName,
                  app.getPath('userData')
                );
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

    ipcMain.handle('voucherNumbersReset', async () => {
      try {
        const savedPreferences = loadPreferences();
        const currentCompanyName = savedPreferences?.settings?.companyName;
        saveVoucherNumbersToFile(
          [],
          currentCompanyName,
          app.getPath('userData')
        );
        return { success: true };
      } catch (error) {
        console.error('Error resetting voucher numbers:', error);
        return { success: false, error: error.message };
      }
    });

    ipcMain.handle(
      'getTrailBalance',
      async (event, { hostname, xmlReqData, workspaceId }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling trail balance');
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
          console.error('Error fetching trail balance data from Tally:', error);
          return error;
        }
      }
    );

    const getLatestAlterIdAndUpdateCustomer = (
      type: string,
      data: any,
      workspaceId: string,
      companyNamePrev?: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

        const ledgerItems =
          result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]?.[type];

        if (ledgerItems) {
          // Extract all ALTERID values and convert to numbers
          const alterIds = ledgerItems?.map((item) => {
            return parseInt(item?.ALTERID?.[0]?._, 10);
          });

          console.log('Customer ALTERID Values:', alterIds);

          // Find the highest ALTERID
          const latestAlterId = Math.max(...alterIds);
          console.log('customerAlterid', latestAlterId);

          const savedPreferences = loadPreferences();
          const currentCompanyName = savedPreferences?.settings?.companyName;
          const targetCompanyName = companyNamePrev || currentCompanyName;
          const companies = Array.isArray(savedPreferences?.settings?.companies)
            ? savedPreferences.settings.companies
            : [];

          if (targetCompanyName && companies.length) {
            let preferencesUpdated = false;
            const updatedCompanies = companies.map((company) => {
              if (company?.name !== targetCompanyName) {
                return company;
              }
              const existingMapping = company?.alterIds?.mapping || {};
              const existingTempAlterId =
                existingMapping?.temp_customer_alterid;

              if (
                existingTempAlterId !== undefined &&
                existingTempAlterId !== null &&
                Number(existingTempAlterId) >= latestAlterId
              ) {
                return company;
              }

              preferencesUpdated = true;
              return {
                ...company,
                alterIds: {
                  ...company?.alterIds,
                  mapping: {
                    ...existingMapping,
                    temp_customer_alterid: latestAlterId,
                  },
                },
              };
            });

            if (preferencesUpdated) {
              const cleanedPreferences = { ...savedPreferences };
              delete cleanedPreferences.CUSTOMER_ALTERID;
              delete cleanedPreferences.TEMP_CUSTOMER_ALTERID;

              savePreferences({
                ...cleanedPreferences,
                settings: {
                  ...(cleanedPreferences.settings || {}),
                  companies: updatedCompanies,
                },
              });
            }
          }
        }
      });
    };

    const getLatestAlterIdAndUpdateProduct = (
      type: string,
      data: any,
      workspaceId: string,
      companyNamePrev?: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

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
          const currentCompanyName = savedPreferences?.settings?.companyName;
          const targetCompanyName = companyNamePrev || currentCompanyName;
          const companies = Array.isArray(savedPreferences?.settings?.companies)
            ? savedPreferences.settings.companies
            : [];

          if (targetCompanyName && companies.length) {
            let preferencesUpdated = false;
            const updatedCompanies = companies.map((company) => {
              if (company?.name !== targetCompanyName) {
                return company;
              }
              const existingMapping = company?.alterIds?.mapping || {};
              const existingTempAlterId = existingMapping?.temp_product_alterid;

              if (
                existingTempAlterId !== undefined &&
                existingTempAlterId !== null &&
                Number(existingTempAlterId) >= latestAlterId
              ) {
                return company;
              }

              preferencesUpdated = true;
              return {
                ...company,
                alterIds: {
                  ...company?.alterIds,
                  mapping: {
                    ...existingMapping,
                    temp_product_alterid: latestAlterId,
                  },
                },
              };
            });

            if (preferencesUpdated) {
              const cleanedPreferences = { ...savedPreferences };
              delete cleanedPreferences.PRODUCT_ALTERID;
              delete cleanedPreferences.TEMP_PRODUCT_ALTERID;

              savePreferences({
                ...cleanedPreferences,
                settings: {
                  ...(cleanedPreferences.settings || {}),
                  companies: updatedCompanies,
                },
              });
            }
          }
        }
      });
    };

    const getLatestAlterIdAndUpdateVoucherProduct = (
      type: string,
      data: any,
      workspaceId: string,
      companyNamePrev?: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

        const stockItems =
          result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]?.[type];

        if (stockItems) {
          // Extract all ALTERID values and convert to numbers
          const alterIds = stockItems?.map((item) => {
            return parseInt(item?.ALTERID?.[0]?._, 10);
          });

          console.log('Voucher Product ALTERID Values:', alterIds);

          // Find the highest ALTERID
          const latestAlterId = Math.max(...alterIds);
          console.log('voucherProductAlterid', latestAlterId);

          const savedPreferences = loadPreferences();
          const currentCompanyName = savedPreferences?.settings?.companyName;
          const targetCompanyName = companyNamePrev || currentCompanyName;
          const companies = Array.isArray(savedPreferences?.settings?.companies)
            ? savedPreferences.settings.companies
            : [];

          if (targetCompanyName && companies.length) {
            let preferencesUpdated = false;
            const updatedCompanies = companies.map((company) => {
              if (company?.name !== targetCompanyName) {
                return company;
              }
              const existingMapping = company?.alterIds?.mapping || {};
              const existingTempAlterId =
                existingMapping?.temp_voucher_products_alterid;

              if (
                existingTempAlterId !== undefined &&
                existingTempAlterId !== null &&
                Number(existingTempAlterId) >= latestAlterId
              ) {
                return company;
              }

              preferencesUpdated = true;
              return {
                ...company,
                alterIds: {
                  ...company?.alterIds,
                  mapping: {
                    ...existingMapping,
                    temp_voucher_products_alterid: latestAlterId,
                  },
                },
              };
            });

            if (preferencesUpdated) {
              const cleanedPreferences = { ...savedPreferences };

              savePreferences({
                ...cleanedPreferences,
                settings: {
                  ...(cleanedPreferences.settings || {}),
                  companies: updatedCompanies,
                },
              });
            }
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
          const savedPreferences = loadPreferences();

          if (response?.data) {
            getLatestAlterIdAndUpdateCustomer(
              'LEDGER',
              response?.data,
              workspaceId,
              savedPreferences?.settings?.companyNamePrev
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
      'getStockGroups',
      async (event, { hostname, xmlReqData }) => {
        if (!xmlReqData) {
          return;
        }
        try {
          console.log('calling stockgroups');
          const response = await axios.post(hostname, xmlReqData, {
            headers: {
              'Content-Type': 'application/xml',
            },
          });

          if (response?.data) {
            console.log('stockgroups response', response?.data);
            return response?.data;
          }

          return null;
        } catch (error) {
          console.error('Error fetching stock group data from Tally:', error);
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
          const savedPreferences = loadPreferences();

          if (response?.data) {
            getLatestAlterIdAndUpdateProduct(
              'STOCKITEM',
              response?.data,
              workspaceId,
              savedPreferences?.settings?.companyNamePrev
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
          const response = await axios.post(hostname, xmlReqData);
          const savedPreferences = loadPreferences();
          getLatestAlterIdAndUpdateVoucherProduct(
            'STOCKITEM',
            response?.data,
            workspaceId,
            savedPreferences?.settings?.companyNamePrev
          );
          return response.data;
        } catch (error) {
          console.error('Error in getVoucherStockItems:', error);
          throw error;
        }
      }
    );

    const getLatestAlterIdAndUpdateVoucherCustomers = (
      type: string,
      data: any,
      workspaceId: string,
      companyNamePrev?: string
    ) => {
      parser.parseString(data, (err, result) => {
        if (err) {
          console.error('Error parsing XML:', err);
          return;
        }

        const ledgerItems =
          result?.ENVELOPE?.BODY?.[0]?.DATA?.[0]?.COLLECTION?.[0]?.[type];

        if (ledgerItems) {
          // Extract all ALTERID values and convert to numbers
          const alterIds = ledgerItems?.map((item) => {
            return parseInt(item?.ALTERID?.[0]?._, 10);
          });

          console.log('Voucher Customer ALTERID Values:', alterIds);

          // Find the highest ALTERID
          const latestAlterId = Math.max(...alterIds);
          console.log('voucherCustomerAlterid', latestAlterId);

          const savedPreferences = loadPreferences();
          const currentCompany = savedPreferences?.settings?.companyName;
          const currentCompanyName = savedPreferences?.settings?.companyName;

          // Only proceed if we have a current company name
          if (currentCompanyName) {
            // Update workspace-based alter ID with nested company structure
            const targetCompanyName = companyNamePrev || currentCompanyName;
            const companies = Array.isArray(
              savedPreferences?.settings?.companies
            )
              ? savedPreferences.settings.companies
              : [];

            if (targetCompanyName && companies.length) {
              let preferencesUpdated = false;
              const updatedCompanies = companies.map((company) => {
                if (company?.name !== targetCompanyName) {
                  return company;
                }
                const existingMapping = company?.alterIds?.mapping || {};
                const existingTempAlterId =
                  existingMapping?.temp_voucher_customers_alterid;

                if (
                  existingTempAlterId !== undefined &&
                  existingTempAlterId !== null &&
                  Number(existingTempAlterId) >= latestAlterId
                ) {
                  return company;
                }

                preferencesUpdated = true;
                return {
                  ...company,
                  alterIds: {
                    ...company?.alterIds,
                    mapping: {
                      ...existingMapping,
                      temp_voucher_customers_alterid: latestAlterId,
                    },
                  },
                };
              });

              if (preferencesUpdated) {
                const cleanedPreferences = { ...savedPreferences };
                delete cleanedPreferences.VOUCHERS_CUSTOMERS_ALTERID;
                delete cleanedPreferences.TEMP_VOUCHERS_CUSTOMERS_ALTERID;

                savePreferences({
                  ...cleanedPreferences,
                  settings: {
                    ...(cleanedPreferences.settings || {}),
                    companies: updatedCompanies,
                  },
                });
              }
            }
          }
        }
      });
    };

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
          const savedPreferences = loadPreferences();

          if (response?.data) {
            getLatestAlterIdAndUpdateVoucherCustomers(
              'LEDGER',
              response?.data,
              workspaceId,
              savedPreferences?.settings?.companyNamePrev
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
          console.log('Order response1: ', response.data);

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
      const savedPreferences = loadPreferences();
      const companyNamePrev = savedPreferences?.settings?.companyNamePrev;

      const processFilesInFolder = async (finalFolderPath) => {
        console.log('Checking the folder path');
        if (!fs.existsSync(finalFolderPath)) {
          console.log('Given path does not exist');
          return {
            success: false,
            message: `No invoice files found to sync`,
            files: null,
          };
        }

        try {
          const allFiles = readdirSync(finalFolderPath);
          const validFiles = [];

          for (const file of allFiles) {
            const extension = file.split('.').pop()?.toLowerCase();
            if (!['pdf', 'jpg', 'jpeg', 'png'].includes(extension)) continue;

            validFiles.push(file);
          }

          console.log('Filtered files: ', validFiles);

          if (validFiles.length === 0) {
            console.log('No valid files found');
            return {
              success: false,
              message: 'No invoice files found to sync.',
              files: null,
            };
          }

          const processedFiles = await Promise.all(
            validFiles.map(async (file) => {
              const fullPath = path.join(finalFolderPath, file);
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

                // Check if voucher number matches for PDF files
                let isSftpUpload = false;
                if (savedPreferences?.userData?.selectedErpType === 'TALLY') {
                  const userDataPath = app.getPath('userData');
                  isSftpUpload = !isVoucherNumberMatching(file, userDataPath);
                }

                return {
                  fileName: file,
                  base64Content,
                  fileType,
                  isSftpUpload,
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
      };

      if (savedPreferences?.userData?.selectedErpType === 'TALLY') {
        if (!companyNamePrev) {
          return {
            success: false,
            message: 'No files found',
            files: null,
          };
        }

        const substituteCompanyName = companyNamePrev.replace(
          /[\/\\:*?"<>|]/g,
          '-'
        );
        const companyGuidPrev = savedPreferences?.settings?.companyGuidPrev;

        let finalFolderPath = folderPath;
        const companyNameFolderPath = path.join(
          folderPath,
          substituteCompanyName
        );
        const companyGuidFolderPath = path.join(folderPath, companyGuidPrev);

        if (existsSync(companyNameFolderPath)) {
          finalFolderPath = companyNameFolderPath;
          console.log('Folder path company', companyNameFolderPath);
        } else if (existsSync(companyGuidFolderPath)) {
          console.log('Folder path guid', companyGuidFolderPath);
          finalFolderPath = companyGuidFolderPath;
        } else {
          console.log('No company Folder path exist ');
          return {
            success: false,
            message: 'No company folder found',
            files: null,
          };
        }

        console.log('Final folderPath (TALLY): ', finalFolderPath);

        return await processFilesInFolder(finalFolderPath);
      }

      if (savedPreferences?.userData?.selectedErpType === 'CUSTOM') {
        const finalCustomFolderPath = folderPath;

        console.log('Final folderPath (CUSTOM): ', finalCustomFolderPath);

        return await processFilesInFolder(finalCustomFolderPath);
      }

      return {
        success: false,
        message: 'Unsupported ERP type',
        files: null,
      };
    });

    ipcMain.handle('getLocalFiles', async (event, { folderPath }) => {
      console.log('folderPath: ', folderPath);
      try {
        const allFiles = readdirSync(folderPath);
        const validFiles = [];

        const savedPreferences = loadPreferences();
        const customSettings =
          savedPreferences?.userData?.selectedErpType === 'CUSTOM'
            ? getCustomSettings(savedPreferences)
            : savedPreferences?.settings;
        const {
          isSyncCustomer,
          isSyncProducts,
          isSyncPriceList,
          isSyncInvoices,
          isSyncLedger,
          isSyncCfa,
          isSyncDivisions,
          isSyncTrialBalance,
          isSyncOrderInbound,
          isSyncDispatchInbound,
        } = customSettings || {};

        const masterSyncMap = {
          CUSTOMER_MASTER: isSyncCustomer,
          PRODUCT_MASTER: isSyncProducts,
          PRICE_LIST: isSyncPriceList,
          INVOICE_INBOUND: isSyncInvoices,
          LEDGER_DETAILS: isSyncLedger,
          CFA_MASTER: isSyncCfa,
          DIVISION_MASTER: isSyncDivisions,
          TRIALBALANCE_MASTER: isSyncTrialBalance,
          ORDER_INBOUND: isSyncOrderInbound,
          DISPATCH_INBOUND: isSyncDispatchInbound,
        };

        for (const file of allFiles) {
          const extension = file.split('.').pop()?.toLowerCase();
          if (!['csv', 'xls', 'xlsx'].includes(extension)) continue;

          const isCustomerFile = /customer/i.test(file);
          const isProductFile = /product/i.test(file);
          const isPriceListFile = /pricelist/i.test(file);
          const isInvoiceFile = /invoice/i.test(file);
          const isLedgerFile = /ledger/i.test(file);
          const isCfaFile = /cfa/i.test(file);
          const isDivisionFile = /division/i.test(file);
          const isTrialBalanceFile = /trial[_\s-]?balance/i.test(file);
          const isSyncOrderInboundFile = /order[_\s-]?inbound/i.test(file);
          const isDispatchInboundFile = /dispatch[_\s-]?inbound/i.test(file);

          const shouldIncludeFile =
            (masterSyncMap['CUSTOMER_MASTER'] && isCustomerFile) ||
            (masterSyncMap['PRODUCT_MASTER'] && isProductFile) ||
            (masterSyncMap['PRICE_LIST'] && isPriceListFile) ||
            (masterSyncMap['INVOICE_INBOUND'] && isInvoiceFile) ||
            (masterSyncMap['LEDGER_DETAILS'] && isLedgerFile) ||
            (masterSyncMap['CFA_MASTER'] && isCfaFile) ||
            (masterSyncMap['DIVISION_MASTER'] && isDivisionFile) ||
            (masterSyncMap['TRIALBALANCE_MASTER'] && isTrialBalanceFile) ||
            (masterSyncMap['ORDER_INBOUND'] && isSyncOrderInboundFile) ||
            (masterSyncMap['DISPATCH_INBOUND'] && isDispatchInboundFile);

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
        const customSettings =
          savedPreferences?.userData?.selectedErpType === 'CUSTOM'
            ? getCustomSettings(savedPreferences)
            : savedPreferences?.settings;
        const filters = {
          isSyncCustomer: customSettings?.isSyncCustomer,
          isSyncProducts: customSettings?.isSyncProducts,
          isSyncPriceList: customSettings?.isSyncPriceList,
          isSyncInvoices: customSettings?.isSyncInvoices,
          isSyncLedger: customSettings?.isSyncLedger,
          isSyncCfa: customSettings?.isSyncCfa,
          isSyncDivisions: customSettings?.isSyncDivisions,
          isSyncTrialBalance: customSettings?.isSyncTrialBalance,
          isSyncOrderInbound: customSettings?.isSyncOrderInbound,
          isSyncDispatchInbound: customSettings?.isSyncDispatchInbound,
          isAll: customSettings?.isAll,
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
          const regexMap = {
            isSyncCustomer: [/customers?/i],
            isSyncProducts: [/products?/i],
            isSyncPriceList: [/pricelists?/i],
            isSyncInvoices: [/invoices?/i],
            isSyncLedger: [/ledgers?/i],
            isSyncCfa: [/cfas?/i],
            isSyncDivisions: [/divisions?/i],
            isSyncTrialBalance: [/trial[_\s-]?balance/i],
            isSyncOrderInbound: [/order[_\s-]?inbound/i],
            isSyncDispatchInbound: [/dispatch[_\s-]?inbound/i],
          };

          files = files.filter((file) => {
            return Object.entries(regexMap).some(([filterKey, patterns]) => {
              return (
                filters[filterKey] &&
                patterns.some((pattern) => pattern.test(file))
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

    ipcMain.handle('moveLocalInvoicesFiles', async (event, { folderPath }) => {
      try {
        const savedPreferences = loadPreferences();
        const companyNamePrev = savedPreferences?.settings?.companyNamePrev;
        const erpSystemCode = savedPreferences?.userData?.selectedErpType;

        let finalFolderPath = folderPath;

        if (erpSystemCode === 'TALLY') {
          if (!companyNamePrev) {
            return {
              success: false,
              message: 'No company name found in preferences',
            };
          }

          const substituteCompanyName = companyNamePrev.replace(
            /[\/\\:*?"<>|]/g,
            '-'
          );
          const companyGuidPrev = savedPreferences?.settings?.companyGuidPrev;

          const companyNameFolderPath = path.join(
            folderPath,
            substituteCompanyName
          );
          const companyGuidFolderPath = path.join(folderPath, companyGuidPrev);

          if (existsSync(companyNameFolderPath)) {
            finalFolderPath = companyNameFolderPath;
          } else if (existsSync(companyGuidFolderPath)) {
            finalFolderPath = companyGuidFolderPath;
          } else {
            return {
              success: false,
              message: '',
            };
          }
        }

        console.log('Final folderPath for moving files:', finalFolderPath);

        if (!existsSync(finalFolderPath)) {
          return {
            success: false,
            message: 'Folder path does not exist.',
          };
        }

        const files = readdirSync(finalFolderPath).filter((file) =>
          ['pdf', 'jpg', 'jpeg', 'png'].some((ext) =>
            file.toLowerCase().endsWith(ext)
          )
        );

        if (files.length === 0) {
          return {
            success: false,
            message:
              'No supported files (pdf, jpg, jpeg, png) found in the selected folder.',
          };
        }

        const backupFolder = path.join(finalFolderPath, 'backup');
        if (!existsSync(backupFolder)) {
          mkdirSync(backupFolder);
        }

        for (const file of files) {
          const filePath = path.join(finalFolderPath, file);
          const newPath = path.join(backupFolder, file);

          try {
            renameSync(filePath, newPath);
            console.log(`Moved file: ${file} → backup folder`);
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
        const preferences = JSON.parse(readFileSync(preferencesFile, 'utf8'));
        const updatedPreferences = initializeStartDate(preferences);
        return updatedPreferences;
      } catch (error) {
        return {};
      }
    }

    function getCustomSettings(preferences) {
      const companies = Array.isArray(preferences?.settings?.companies)
        ? preferences.settings.companies
        : [];
      return (
        companies.find((company) => company?.companyType === 'CUSTOM') || {}
      );
    }

    // Save preferences
    function savePreferences(preferences) {
      console.log('userDataPath: ', userDataPath);
      console.log('preferencesFile: ', preferencesFile);
      const cleanedPreferences = { ...preferences };
      delete cleanedPreferences.VOUCHERS_PRODUCTS_ALTERID;
      delete cleanedPreferences.TEMP_VOUCHERS_PRODUCTS_ALTERID;
      delete cleanedPreferences.CUSTOMER_ALTERID;
      delete cleanedPreferences.TEMP_CUSTOMER_ALTERID;
      delete cleanedPreferences.VOUCHERS_ALTERID;
      delete cleanedPreferences.TEMP_VOUCHERS_ALTERID;
      delete cleanedPreferences.PRODUCT_ALTERID;
      delete cleanedPreferences.TEMP_PRODUCT_ALTERID;
      delete cleanedPreferences.VOUCHERS_CUSTOMERS_ALTERID;
      delete cleanedPreferences.TEMP_VOUCHERS_CUSTOMERS_ALTERID;
      writeFileSync(
        preferencesFile,
        JSON.stringify(cleanedPreferences, null, 2)
      );
    }

    function initializeStartDate(preferences) {
      if (!preferences || !preferences.settings) {
        return preferences;
      }

      // Start with existing preferences; we'll enforce flags after alter IDs are reset
      let updatedPreferences = {
        ...preferences,
      };

      let preferencesChanged = false;

      const workspaceId = preferences?.userData?.workspaceId;
      const isCustomerMaster = preferences?.settings?.isCustomerMaster;
      const isVoucherCustomerMaster =
        preferences?.settings?.isVoucherCustomerMaster;
      const companyKey =
        preferences?.settings?.companyNamePrev ||
        preferences?.settings?.companyGuidPrev ||
        '';

      // Reset customer alterId only when customer master is enabled
      if (
        workspaceId &&
        companyKey &&
        isCustomerMaster &&
        isVoucherCustomerMaster
      ) {
        const customerAlterIds = { ...(preferences?.CUSTOMER_ALTERID || {}) };
        const workspaceCustomerAlterIds = {
          ...(customerAlterIds[workspaceId] || {}),
        };
        if (workspaceCustomerAlterIds[companyKey] !== '0') {
          workspaceCustomerAlterIds[companyKey] = '0';
          customerAlterIds[workspaceId] = workspaceCustomerAlterIds;
          updatedPreferences = {
            ...updatedPreferences,
            CUSTOMER_ALTERID: customerAlterIds,
          };
          preferencesChanged = true;
        }
      }
      const isVoucherProductMaster =
        preferences?.settings?.isVoucherProductMaster;
      const isProductMaster = preferences?.settings?.isProductMaster;
      let companies = Array.isArray(updatedPreferences?.settings?.companies)
        ? updatedPreferences.settings.companies
        : [];
      const isCompanyMatch = (company) =>
        company?.name === companyKey || company?.guid === companyKey;

      const updateCompanyAlterIds = (updateFn) => {
        let didUpdate = false;
        const updatedCompanies = companies.map((company) => {
          if (!isCompanyMatch(company)) {
            return company;
          }
          const existingMapping = company?.alterIds?.mapping || {};
          const nextMapping = updateFn(existingMapping);
          if (!nextMapping) {
            return company;
          }
          didUpdate = true;
          return {
            ...company,
            alterIds: {
              ...company?.alterIds,
              mapping: nextMapping,
            },
          };
        });

        if (didUpdate) {
          companies = updatedCompanies;
          updatedPreferences = {
            ...updatedPreferences,
            settings: {
              ...(updatedPreferences.settings || {}),
              companies: updatedCompanies,
            },
          };
          preferencesChanged = true;
        }
      };

      if (
        workspaceId &&
        companyKey &&
        isProductMaster &&
        isVoucherProductMaster
      ) {
        updateCompanyAlterIds((existingMapping) => {
          const nextMapping = { ...existingMapping };
          let changed = false;

          if (existingMapping?.voucher_product_alterid !== '0') {
            nextMapping.voucher_product_alterid = '0';
            changed = true;
          }

          if (existingMapping?.temp_voucher_products_alterid !== '0') {
            nextMapping.temp_voucher_products_alterid = '0';
            changed = true;
          }

          return changed ? nextMapping : null;
        });
      }

      if (
        workspaceId &&
        companyKey &&
        isProductMaster &&
        !isVoucherProductMaster
      ) {
        const matchedCompany = companies.find((company) =>
          isCompanyMatch(company)
        );
        const productAlterId =
          matchedCompany?.alterIds?.mapping?.product_alterid;
        if (productAlterId) {
          updateCompanyAlterIds((existingMapping) => {
            if (existingMapping?.voucher_product_alterid === productAlterId) {
              return null;
            }
            return {
              ...existingMapping,
              voucher_product_alterid: productAlterId,
            };
          });
        }

        const tempProductAlterId =
          matchedCompany?.alterIds?.mapping?.temp_product_alterid;
        if (tempProductAlterId) {
          updateCompanyAlterIds((existingMapping) => {
            if (
              existingMapping?.temp_voucher_products_alterid ===
              tempProductAlterId
            ) {
              return null;
            }
            return {
              ...existingMapping,
              temp_voucher_products_alterid: tempProductAlterId,
            };
          });
        }
      }

      const masterFlagsInitialized =
        preferences?.settings?.masterFlagsInitialized;
      if (!masterFlagsInitialized) {
        updatedPreferences = {
          ...updatedPreferences,
          settings: {
            ...(updatedPreferences.settings || {}),
            isCustomerMaster: true,
            isVoucherCustomerMaster: false,
            isProductMaster: false,
            isVoucherProductMaster: true,
            masterFlagsInitialized: true,
          },
        };
        preferencesChanged = true;
      }

      const { startDate, voucherStartDate, voucherCustomerStartDate } =
        updatedPreferences.settings;

      if (startDate) {
        if (preferencesChanged) {
          savePreferences(updatedPreferences);
        }
        return updatedPreferences;
      }

      const dateToUse = voucherStartDate || voucherCustomerStartDate;

      if (dateToUse) {
        updatedPreferences = {
          ...updatedPreferences,
          settings: {
            ...(updatedPreferences.settings || {}),
            startDate: dateToUse,
          },
        };
        preferencesChanged = true;

        console.log(
          `Setting startDate to: ${dateToUse} (from ${
            voucherCustomerStartDate
              ? 'voucherCustomerStartDate'
              : 'customerStartDate'
          })`
        );
      }

      if (preferencesChanged) {
        savePreferences(updatedPreferences);
        return updatedPreferences;
      }

      console.log(
        'No customerStartDate or voucherCustomerStartDate found, startDate not set'
      );
      return preferences;
    }

    // Listen for IPC events
    ipcMain.handle('getPreferences', () => loadPreferences());
    ipcMain.handle('setPreferences', (event, preferences) => {
      savePreferences(preferences);

      if (preferences?.settings?.logRotation) {
        if (logManager) {
          logManager.updateLogRotationDays(preferences.settings.logRotation);
        }
      }

      return true;
    });

    ipcMain.handle('initializeAutomaticSync', () => {
      // This is called manually from the renderer when settings are saved
      // It reinitializes cron jobs with current settings
      console.log('Manual cron job initialization triggered from renderer');
      initializeSyncJob();
      initializeSyncNowJob();
      initializeTallySalesOrderSync();
      initializeCustomSalesOrderSync();
      return true;
    });

    ipcMain.handle('getLogManager', () => {
      return logManager
        ? {
            ...logManager.getLogFileInfo(),
            getCurrentLogFilePath: logManager.getCurrentLogFilePath(),
            getLogsFolder: logManager.getLogsFolder(),
          }
        : null;
    });

    ipcMain.handle('readLogFile', async () => {
      try {
        const fs = require('fs');
        const currentLogPath = logManager?.getCurrentLogFilePath();
        if (currentLogPath && fs.existsSync(currentLogPath)) {
          return fs.readFileSync(currentLogPath, 'utf8');
        }
        return null;
      } catch (error) {
        console.error('Error reading log file:', error);
        return null;
      }
    });

    ipcMain.handle('setAlterId1', (event, { workspaceId, companyNamePrev }) => {
      console.log('called setAlterId1 with:', {
        workspaceId,
        companyNamePrev,
      });
      const savedPreferences = loadPreferences();
      const currentCompany = savedPreferences?.settings?.companyName;
      const currentCompanyGuid = savedPreferences?.settings?.companyGuid;

      console.log('Current company:', currentCompany);
      console.log('Previous sync company:', companyNamePrev);
      const companies = Array.isArray(savedPreferences?.settings?.companies)
        ? savedPreferences.settings.companies
        : [];
      const targetCompanyName =
        companyNamePrev || savedPreferences?.settings?.companyName;
      const targetCompany = companies.find(
        (company) => company?.name === targetCompanyName
      );
      const companyAlterId =
        targetCompany?.alterIds?.mapping?.temp_product_alterid;

      if (companyAlterId) {
        console.log('Found company-specific alter ID:', companyAlterId);
        const updatedCompanies = companies.map((company) => {
          if (company?.name !== targetCompanyName) {
            return company;
          }
          return {
            ...company,
            alterIds: {
              ...company?.alterIds,
              mapping: {
                ...(company?.alterIds?.mapping || {}),
                product_alterid: companyAlterId,
              },
            },
          };
        });

        const cleanedPreferences = { ...savedPreferences };
        delete cleanedPreferences.PRODUCT_ALTERID;
        delete cleanedPreferences.TEMP_PRODUCT_ALTERID;

        savePreferences({
          ...cleanedPreferences,
          settings: {
            ...(cleanedPreferences.settings || {}),
            companies: updatedCompanies,
          },
        });

        console.log('Successfully saved product_alterid');
      } else {
        console.log(
          'No company-specific temp product alter ID found for:',
          targetCompanyName
        );
      }
    });
    ipcMain.handle('setAlterId2', (event, { workspaceId, companyNamePrev }) => {
      console.log('called setAlterId2 with:', {
        workspaceId,
        companyNamePrev,
      });
      const savedPreferences = loadPreferences();
      const currentCompany = savedPreferences?.settings?.companyName;
      const currentCompanyGuid = savedPreferences?.settings?.companyGuid;

      console.log('Current company:', currentCompany);
      console.log('Previous sync company:', companyNamePrev);
      console.log('Current company GUID:', currentCompanyGuid);
      console.log('Previous company name:', companyNamePrev);
      const companies = Array.isArray(savedPreferences?.settings?.companies)
        ? savedPreferences.settings.companies
        : [];
      const targetCompanyName =
        companyNamePrev || savedPreferences?.settings?.companyName;
      const targetCompany = companies.find(
        (company) => company?.name === targetCompanyName
      );
      const companyAlterId =
        targetCompany?.alterIds?.mapping?.temp_vouchers_alterid;

      if (companyAlterId) {
        console.log('Found company-specific alter ID:', companyAlterId);
        const updatedCompanies = companies.map((company) => {
          if (company?.name !== targetCompanyName) {
            return company;
          }
          return {
            ...company,
            alterIds: {
              ...company?.alterIds,
              mapping: {
                ...(company?.alterIds?.mapping || {}),
                voucher_alterid: companyAlterId,
              },
            },
          };
        });

        const cleanedPreferences = { ...savedPreferences };
        delete cleanedPreferences.VOUCHERS_ALTERID;
        delete cleanedPreferences.TEMP_VOUCHERS_ALTERID;

        savePreferences({
          ...cleanedPreferences,
          settings: {
            ...(cleanedPreferences.settings || {}),
            companies: updatedCompanies,
          },
        });

        console.log('Successfully saved voucher_alterid');
      } else {
        console.log(
          'No company-specific temp voucher alter ID found for:',
          targetCompanyName
        );
      }
    });

    ipcMain.handle('setAlterId3', (event, { workspaceId, companyNamePrev }) => {
      console.log('called setAlterId3 with:', {
        workspaceId,
        companyNamePrev,
      });
      const savedPreferences = loadPreferences();
      const currentCompany = savedPreferences?.settings?.companyName;
      const currentCompanyGuid = savedPreferences?.settings?.companyGuid;

      console.log('Current company:', currentCompany);
      console.log('Previous sync company:', companyNamePrev);
      console.log('Current company GUID:', currentCompanyGuid);
      console.log('Previous company name:', companyNamePrev);
      const companies = Array.isArray(savedPreferences?.settings?.companies)
        ? savedPreferences.settings.companies
        : [];
      const targetCompanyName =
        companyNamePrev || savedPreferences?.settings?.companyName;
      const targetCompany = companies.find(
        (company) => company?.name === targetCompanyName
      );
      const companyAlterId =
        targetCompany?.alterIds?.mapping?.temp_customer_alterid;

      if (companyAlterId) {
        console.log('Found company-specific alter ID:', companyAlterId);
        const updatedCompanies = companies.map((company) => {
          if (company?.name !== targetCompanyName) {
            return company;
          }
          return {
            ...company,
            alterIds: {
              ...company?.alterIds,
              mapping: {
                ...(company?.alterIds?.mapping || {}),
                customer_alterid: companyAlterId,
              },
            },
          };
        });

        const cleanedPreferences = { ...savedPreferences };
        delete cleanedPreferences.CUSTOMER_ALTERID;
        delete cleanedPreferences.TEMP_CUSTOMER_ALTERID;

        savePreferences({
          ...cleanedPreferences,
          settings: {
            ...(cleanedPreferences.settings || {}),
            companies: updatedCompanies,
          },
        });

        console.log('Successfully saved customer_alterid');
      } else {
        console.log(
          'No company-specific temp customer alter ID found for:',
          targetCompanyName
        );
      }
    });

    ipcMain.handle('setAlterId4', (event, { workspaceId, companyNamePrev }) => {
      console.log('called setAlterId4 with:', {
        workspaceId,
        companyNamePrev,
      });
      const savedPreferences = loadPreferences();
      const currentCompany = savedPreferences?.settings?.companyName;
      const currentCompanyGuid = savedPreferences?.settings?.companyGuid;

      console.log('Current company:', currentCompany);
      console.log('Previous sync company:', companyNamePrev);
      const companies = Array.isArray(savedPreferences?.settings?.companies)
        ? savedPreferences.settings.companies
        : [];
      const targetCompanyName =
        companyNamePrev || savedPreferences?.settings?.companyName;
      const targetCompany = companies.find(
        (company) => company?.name === targetCompanyName
      );
      const companyAlterId =
        targetCompany?.alterIds?.mapping?.temp_voucher_products_alterid;

      if (companyAlterId) {
        console.log('Found company-specific alter ID:', companyAlterId);
        const updatedCompanies = companies.map((company) => {
          if (company?.name !== targetCompanyName) {
            return company;
          }
          return {
            ...company,
            alterIds: {
              ...company?.alterIds,
              mapping: {
                ...(company?.alterIds?.mapping || {}),
                voucher_product_alterid: companyAlterId,
              },
            },
          };
        });

        const cleanedPreferences = { ...savedPreferences };

        savePreferences({
          ...cleanedPreferences,
          settings: {
            ...(cleanedPreferences.settings || {}),
            companies: updatedCompanies,
          },
        });

        console.log('Successfully saved voucher_product_alterid');
      } else {
        console.log(
          'No company-specific temp voucher product alter ID found for:',
          targetCompanyName
        );
      }
    });

    ipcMain.handle('setAlterId5', (event, { workspaceId, companyNamePrev }) => {
      console.log('called setAlterId5 with:', {
        workspaceId,
        companyNamePrev,
      });
      const savedPreferences = loadPreferences();
      const currentCompany = savedPreferences?.settings?.companyName;
      const currentCompanyGuid = savedPreferences?.settings?.companyGuid;

      console.log('Current company:', currentCompany);
      console.log('Previous sync company:', companyNamePrev);
      const companies = Array.isArray(savedPreferences?.settings?.companies)
        ? savedPreferences.settings.companies
        : [];
      const targetCompanyName =
        companyNamePrev || savedPreferences?.settings?.companyName;
      const targetCompany = companies.find(
        (company) => company?.name === targetCompanyName
      );
      const companyAlterId =
        targetCompany?.alterIds?.mapping?.temp_voucher_customers_alterid;

      if (companyAlterId) {
        console.log('Found company-specific alter ID:', companyAlterId);
        const updatedCompanies = companies.map((company) => {
          if (company?.name !== targetCompanyName) {
            return company;
          }
          return {
            ...company,
            alterIds: {
              ...company?.alterIds,
              mapping: {
                ...(company?.alterIds?.mapping || {}),
                voucher_customer_alterid: companyAlterId,
              },
            },
          };
        });

        const cleanedPreferences = { ...savedPreferences };
        delete cleanedPreferences.VOUCHERS_CUSTOMERS_ALTERID;
        delete cleanedPreferences.TEMP_VOUCHERS_CUSTOMERS_ALTERID;

        savePreferences({
          ...cleanedPreferences,
          settings: {
            ...(cleanedPreferences.settings || {}),
            companies: updatedCompanies,
          },
        });

        console.log('Successfully saved voucher_customer_alterid');
      } else {
        console.log(
          'No company-specific temp voucher customer alter ID found for:',
          targetCompanyName
        );
      }
    });

    // ipcMain.handle('setDate', () => {
    //   console.log('called setDate');
    //   const savedPreferences = loadPreferences();

    //   console.log('savedPreferences: ', savedPreferences);

    //   savePreferences({
    //     ...savedPreferences,
    //     settings: {
    //       ...savedPreferences.settings,
    //       voucherCustomerStartDate: new Date()
    //         .toISOString()
    //         .split('T')[0]
    //         .replace(/-/g, ''),
    //     },
    //   });
    // });

    // ipcMain.handle('setDateVoucherProduct', () => {
    //   console.log('called setDateVoucherProduct');
    //   const savedPreferences = loadPreferences();

    //   console.log('savedPreferences: ', savedPreferences);

    //   savePreferences({
    //     ...savedPreferences,
    //     settings: {
    //       ...savedPreferences.settings,
    //       voucherProductStartDate: new Date()
    //         .toISOString()
    //         .split('T')[0]
    //         .replace(/-/g, ''),
    //     },
    //   });
    // });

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

    function buildCronExpression(hours: number): string {
      if (hours < 1) {
        const minutes = Math.round(hours * 60);
        return `*/${minutes} * * * *`;
      } else {
        return `0 */${hours} * * *`;
      }
    }

    function initializeCronJobs(
      frequencyInMinutes: number,
      frequencyInHours: number
    ) {
      try {
        const cronExpression = buildCronExpression(frequencyInHours);

        console.log(
          `Initializing cron job with frequency: ${frequencyInHours} hr for Tally`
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
              `Cron job triggered every ${frequencyInHours} hr for Tally`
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
        const cronExpression = buildCronExpression(frequencyInHours);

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
            const nowIST = new Date().toLocaleString('en-IN', {
              timeZone: 'Asia/Kolkata',
            });
            console.log(
              `Cron job executed at (IST): ${nowIST} | Every ${frequencyInHours} hr for Tally Sales Order`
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
          mainWindow.webContents.send('sync-tallySalesOrder', false);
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
      const cronExpression = buildCronExpression(frequencyInHours);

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
          const nowIST = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
          });
          console.log(
            `Cron job executed at (IST): ${nowIST} | Every ${frequencyInHours} hr for Custom Sales Order`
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
        mainWindow.webContents.send('sync-customSalesOrder', false);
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
        savedPreferencesconfig.settings.frequency > 0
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

    function initializeCronJobsSyncNow(frequencyInMinutes, frequencyInHours) {
      const cronExpression = buildCronExpression(frequencyInHours);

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
          const nowIST = new Date().toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
          });
          console.log(
            `Cron job executed at (IST): ${nowIST} | Every ${frequencyInHours} hr for Custom`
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
      try {
        const mainWindow = App.mainWindow;
        if (mainWindow && mainWindow.webContents) {
          mainWindow.webContents.send('sync-now', {
            message: 'Sync now event triggered!',
          });
          console.log('Sync now event sent to renderer');
        } else {
          console.warn('Main window not found or not available!');
        }
      } catch (error) {
        console.error('Error while sending sync-now event:', error);
      }
    }

    ipcMain.handle(
      'saveSalesOrdersJson',
      async (_event, { syncType, orders }) => {
        try {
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

        const timestamp = new Date()
          .toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false })
          .replace(/[/:]/g, '-')
          .replace(/,/g, '')
          .replace(/\s+/g, ' ')
          .trim();

        console.log('timestamp', timestamp);
        const temp = `SalesOrders_${timestamp}.csv`;
        const filePath = path.join(salesOrderFolderPath, temp);

        fs.writeFileSync(filePath, csvContent, 'utf8');

        return { success: true, filePath };
      } catch (error) {
        console.error('Error saving CSV file:', error);
        return { success: false, error: error.message };
      }
    });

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

    ipcMain.handle(
      'createExcelFile',
      async (event, uploadStatus: { fileName: string; status: string }[]) => {
        try {
          const worksheetData = uploadStatus.map(({ fileName, status }) => ({
            FileName: fileName,
            Status: status,
          }));

          const timestamp = new Date().toISOString().split('T')[0];
          const userDataPath = app.getPath('userData');
          const savePath = path.join(
            userDataPath,
            `upload_status_${timestamp}.xlsx`
          );
          console.log('savePath', savePath);

          let existingData: any[] = [];

          if (fs.existsSync(savePath)) {
            const workbook = XLSX.readFile(savePath);
            const worksheet = workbook.Sheets['Upload Status'];

            if (worksheet) {
              existingData = XLSX.utils.sheet_to_json(worksheet);
            }
          }

          const combinedData = [...existingData, ...worksheetData];

          const newWorksheet = XLSX.utils.json_to_sheet(combinedData);
          const newWorkbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(
            newWorkbook,
            newWorksheet,
            'Upload Status'
          );

          XLSX.writeFile(newWorkbook, savePath);

          return { success: true, path: savePath };
        } catch (error) {
          console.error('Error generating Excel file:', error);
          return { success: false, error: error.message };
        }
      }
    );
  }
}

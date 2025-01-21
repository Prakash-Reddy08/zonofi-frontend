import * as path from 'path'; 
import SquirrelEvents from './app/events/squirrel.events';
import ElectronEvents from './app/events/electron.events';
import { app, BrowserWindow } from 'electron';
import AutoLaunch from 'auto-launch';
import App from './app/app';

export default class Main {
  static initialize() {
    if (SquirrelEvents.handleEvents()) {
      // Squirrel event handled (except first run event) and app will exit in 1000ms
      app.quit();
    }
  }

  static setupAutoLaunch() {
    const zosyncAutoLauncher = new AutoLaunch({
      name: 'Zosync',
      path: app.getPath('exe'),
    });

    zosyncAutoLauncher.isEnabled().then((isEnabled) => {
      if (!isEnabled) {
        zosyncAutoLauncher.enable().catch((error) => {
          console.error('Failed to enable auto-launch:', error);
        });
      }
    });
  }

  static bootstrapApp() {
    App.main(app, BrowserWindow);
    console.log('Application initialized');

    App.application.on('ready', () => {
        App.mainWindow.on('close', (event) => {
            event.preventDefault();
            App.mainWindow.hide();
            console.log('App window closed. Starting background operations...');
            Main.runBackgroundOperations();
        });

        App.application.on('window-all-closed', () => {
            // console.log('All windows closed. App running in background.');
        });

        // Show the main window when app is activated
        App.application.on('activate', () => {
            if (App.mainWindow) {
                App.mainWindow.show();
                console.log('App window activated.');
            } else {
                App.main(app, BrowserWindow);
            }
        });
    });
}

static runBackgroundOperations() {
    console.log('Background operations have started.');
    
    const executeBackgroundTasks = async () => {
        while (true) {
            try {
                console.log('Executing background task...');
                await Main.performBackgroundTask();
            } catch (error) {
                console.error('Error in background operations:', error);
            }
        }
    };

    executeBackgroundTasks().catch((error) => {
        console.error('Failed to start continuous background tasks:', error);
    });
}

static async performBackgroundTask() {
    // console.log('Performing a background task...');
    await new Promise((resolve) => setTimeout(resolve, 5000)); 
    // console.log('Background task completed.');
}

  static bootstrapAppEvents() {
    ElectronEvents.bootstrapElectronEvents();

    if (!App.isDevelopmentMode()) {
      // UpdateEvents.initAutoUpdateService();
    }
  }
}

// Handle setup events as quickly as possible
Main.initialize();
Main.runBackgroundOperations();
// Enable auto-launch
Main.setupAutoLaunch();

// Bootstrap the app
Main.bootstrapApp();
Main.bootstrapAppEvents();

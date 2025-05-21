!macro customInit
  # Basic welcome page text
  !define MUI_WELCOMEPAGE_TEXT "Welcome to ZoSync Setup.$\r$\n$\r$\nThis will install ZoSync on your computer.$\r$\n$\r$\nClick Next to continue."
!macroend

!macro customInstall
  # Create uninstaller
  WriteUninstaller "$INSTDIR\uninstall.exe"
  
  # Create start menu shortcut
  CreateDirectory "$SMPROGRAMS\ZoSync"
  CreateShortcut "$SMPROGRAMS\ZoSync\ZoSync.lnk" "$INSTDIR\ZoSync.exe"
  
  # Basic registry entry for uninstaller
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\ZoSync" "DisplayName" "ZoSync"
  WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\ZoSync" "UninstallString" "$\"$INSTDIR\uninstall.exe$\""
!macroend

!macro customUnInstall
  # Remove shortcuts
  Delete "$SMPROGRAMS\ZoSync\ZoSync.lnk"
  RMDir "$SMPROGRAMS\ZoSync"
  
  # Remove registry entry
  DeleteRegKey HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\ZoSync"
!macroend 
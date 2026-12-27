export async function chooseProjectFile(): Promise<string | null> {
  // Only Tauri desktop provides a native picker. Never replace it with a fake browser picker.
  if (!('__TAURI_INTERNALS__' in window)) throw new Error('Native file selection is available in the desktop app. Launch using npm run tauri dev.');
  const { open } = await import('@tauri-apps/plugin-dialog');
  const selected = await open({ title: 'Select Design2Code project', multiple: false, directory: false,
    filters: [{ name: 'Design2Code project', extensions: ['d2c'] }] });
  return typeof selected === 'string' ? selected : null;
}

import { chooseProjectFile } from './dialog';
import { useProjectStore } from '../../stores/project.store';
import { useAppStore } from '../../stores/app.store';
export function startProjectCreation() {
  useAppStore.getState().navigate('create-entry');
}
export async function browseForProject() {
  const app = useAppStore.getState();
  try {
    const path = await chooseProjectFile();
    if (path === null) return; // User cancelled, not an error.
    useProjectStore.getState().registerSelectedFile(path);
    app.notify('Project file added to recent history. Full .d2c loading will be implemented in Task 3.', 'info');
    app.navigate('dashboard');
  } catch (error) {
    console.error('Could not select project file', error);
    app.notify(error instanceof Error && error.message.includes('.d2c') ? error.message : 'Could not select the project file. Check file access and try again.', 'error');
  }
}
export function openProjectEntry() {
  useAppStore.getState().notify('Project deserialization is not available yet. Task 3 will implement opening .d2c files.', 'info');
}

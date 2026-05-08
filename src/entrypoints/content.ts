import { YouTubeObserver } from '../components/YouTubeObserver';

export default defineContentScript({
  matches: ['*://www.youtube.com/*'],
  runAt: 'document_idle',
  main() {
    const observer = new YouTubeObserver();
    observer.start();
  },
});

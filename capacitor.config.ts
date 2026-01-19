import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cinextma.app',
  appName: 'Cinextma',
  webDir: 'public',
  server: {
    url: 'http://10.0.2.2:3000', // Points to localhost from Android Emulator
    cleartext: true
  }
};

export default config;

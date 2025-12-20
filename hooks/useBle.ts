import { useState, useEffect } from 'react';
import { Platform, PermissionsAndroid, NativeEventEmitter, NativeModules } from 'react-native';
import BleManager from 'react-native-ble-manager';

const BleManagerModule = NativeModules.BleManager;
const bleEmitter = new NativeEventEmitter(BleManagerModule);

export const useBle = () => {
  const [connection, setConnection] = useState(false);
  const [bleState, setBleState] = useState<boolean>(false);

  const handleAndroidPermissions = async (): Promise<boolean> => {
    if (Platform.OS !== 'android') return true;

    try {
      if (Platform.Version >= 31) {
        const result = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE,
        ]);

        const scanGranted =
          result[PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN] ===
          PermissionsAndroid.RESULTS.GRANTED;
        const connectGranted =
          result[PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT] ===
          PermissionsAndroid.RESULTS.GRANTED;
        const advertiseGranted =
          result[PermissionsAndroid.PERMISSIONS.BLUETOOTH_ADVERTISE] === PermissionsAndroid.RESULTS.GRANTED;

        return scanGranted && connectGranted && advertiseGranted;
      } else if (Platform.Version >= 23) {
        const hasPermission = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (hasPermission) return true;

        const requestResult = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        return requestResult === PermissionsAndroid.RESULTS.GRANTED;
      }
    } catch (err) {
      console.error('[handleAndroidPermissions] Error:', err);
      return false;
    }

    return false;
  };

  const enableBluetooth = async (): Promise<boolean> => {
    try {
      await BleManager.enableBluetooth();
      console.debug('Bluetooth is enabled or user confirmed.');
      return true;
    } catch (error) {
      console.error('User refused to enable Bluetooth:', error);
      return false;
    }
  };

  useEffect(() => {
    let stateSubscription: any;

    const initBle = async () => {
      try {
        await BleManager.start({ showAlert: true });
        console.debug('BleManager started.');

        const permissionGranted = await handleAndroidPermissions();
        if (!permissionGranted) {
          console.warn('BLE permissions denied');
          setConnection(false);
          return;
        }

        const bluetoothEnabled = await enableBluetooth();
        if (!bluetoothEnabled) {
          setConnection(false);
          return;
        }

        stateSubscription = bleEmitter.addListener('BleManagerDidUpdateState', ({ state }) => {
          console.debug('BLE State updated:', state);
          setBleState(state);
          setConnection(state === 'on');
        });

        bleEmitter.addListener('BleManagerDiscoverPeripheral', (device) => {
          console.log('Discovered:', device);

          if (device.advertising) {
            const adv = device.advertising;

            // Local name
            if (adv.localName) {
              console.log('Local Name:', adv.localName);
            }

            // Manufacturer data (usually in bytes)
            if (adv.manufacturerData) {
              const bytes = adv.manufacturerData.bytes;
              console.log('Manufacturer:', bytes);
            }

            // Service data
            if (adv.serviceData) {
              console.log('Service Data:', adv.serviceData);
            }

            // Raw payload if available
            if (adv.serviceUUIDs) {
              console.log('Service UUIDs:', adv.serviceUUIDs);
            }
          }
        });
        // scanner is on
        console.log("Scanner is on!")
        BleManager.scan([], 100, true);
      

      } catch (error) {
        console.error('Failed to initialize BLE:', error);
        setConnection(false);
      }
    };

    initBle();

    return () => {
      if (stateSubscription) stateSubscription.remove();
    };
  }, []);

  return { connection, bleState };
};

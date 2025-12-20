import { useEffect, useRef, useState } from 'react';
import { NativeEventEmitter, NativeModules } from 'react-native';
import BleManager from 'react-native-ble-manager';

const BleManagerModule = NativeModules.BleManager;
const bleEmitter = new NativeEventEmitter(BleManagerModule);

type Peripheral = {
  id: string;
  name?: string | null;
  rssi: number;
  advertising?: {
    serviceUUIDs?: string[];
    [key: string]: any;
  };
};

export const useBleReceiver = (targetServiceUuid?: string, active = true) => {
  const [devices, setDevices] = useState<Record<string, Peripheral>>({});
  const [isScanning, setIsScanning] = useState(false);
  const seenIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const sub = bleEmitter.addListener(
      'BleManagerDiscoverPeripheral',
      (peripheral: Peripheral) => {
        const serviceUUIDs = peripheral.advertising?.serviceUUIDs || [];
        console.log("RROORORORO", serviceUUIDs)

        if (
          targetServiceUuid &&
          !serviceUUIDs
            .map((u) => u.toLowerCase())
            .includes(targetServiceUuid.toLowerCase())
        ) {
          return;
        }

        if (!seenIdsRef.current.has(peripheral.id)) {
          seenIdsRef.current.add(peripheral.id);
          setDevices((prev) => ({ ...prev, [peripheral.id]: peripheral }));
        }

      },
    );

    const services = targetServiceUuid ? [targetServiceUuid] : [];

    setIsScanning(true);
    BleManager.scan(services, 0, true)
      .then(() => {})
      .catch((err) => {
        console.error('Scan error:', err);
        setIsScanning(false);
      });

    return () => {
      sub.remove();
      BleManager.stopScan()
        .catch(() => {})
        .finally(() => setIsScanning(false));
    };
  }, [targetServiceUuid, active]);

  return { devices: Object.values(devices), isScanning };
};

// touch: 2025-12-19T13:19:58

// touch: 2025-12-19T13:50:18

// touch: 2025-12-19T16:27:50

// touch: 2025-12-19T19:00:04

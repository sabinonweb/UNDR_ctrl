import AdvertiserModule from "@/modules/advertiser/src/AdvertiserModule";

export const setupListener = () => {
  console.log('Setting up listener...');
  
  const subscription = AdvertiserModule.addListener(
    'onAdvertiseStatusChanged',
    (event) => {
      console.log('Event received:', event);
    }
  );
  
  return subscription;
};

export const startAdvertising = async () => {
  const uuid = '00001234-0000-1000-8000-00805f9b34fb';
  const payload = '48656c6c6f'; //0xHello 
  
  console.log('Starting...');
  AdvertiserModule.startAdvertising(uuid, payload);
};

export const stopAdvertising = async () => {
  console.log('Stopping...');
  AdvertiserModule.stopAdvertising();
};

// 2025-12-20

// 2025-12-20

// 2025-12-20

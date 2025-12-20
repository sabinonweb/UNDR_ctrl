import { NativeModule, requireNativeModule } from 'expo';

import { ModuleEvents, startAdvertising, stopAdvertising } from './Advertiser.types';

declare class AdvertiserModule extends NativeModule<ModuleEvents> {
  startAdvertising: startAdvertising;
  stopAdvertising: stopAdvertising;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<AdvertiserModule>('Advertiser');

// touch: 2025-12-20T08:39:18

// touch: 2025-12-20T10:11:18

// touch: 2025-12-20T11:46:06

// touch: 2025-12-20T14:02:51

// touch: 2025-12-20T14:46:22

// touch: 2025-12-20T15:53:31

// touch: 2025-12-20T21:16:54

// touch: 2025-12-20T23:15:45

// touch: 2025-12-20T23:59:25

// 2025-12-20

// 2025-12-21

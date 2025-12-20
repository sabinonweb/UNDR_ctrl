type Packet = {
  packetId: string, 
  latitude: number,
  longitude: number,
  createdAt: number,
  ttl: number,
}

class InMemoryPacketDB {
  private packets: Map<string, Packet>

  constructor() {
    this.packets = new Map();
  }

  insert(packet: Packet): boolean {
    if (this.packets.has(packet.packetId)) {
      return false
    }

    if (this.isExpired(packet)) {
      return false
    }
    
    this.packets.set(packet.packetId, packet)
    return true
  }

  isExpired(packet: Packet): boolean { 
    return Date.now() > packet.createdAt + packet.ttl
  }

  cleanup(): void {
    for (const [id, packet] of this.packets) {
      if (this.isExpired(packet)) {
        this.packets.delete(id)
      }
    }
  }

  has(packetId: string): boolean {
    return this.packets.has(packetId)
  }

  getAllActive(): Packet[] {
    const result: Packet[] = []

    for (const [,packet] of this.packets) {
      if (!this.isExpired(packet)) {
        result.push(packet)
      }
    }

    return result
  }
}

function main() {
  const db = new InMemoryPacketDB();

  db.insert({
    packetId: "pkt1",
    latitude: 27.7172,
    longitude: 85.3240,
    createdAt: Date.now(),
    ttl: 5000
  })

  db.insert({
  packetId: "pkt1", 
  latitude: 27.7,
  longitude: 85.3,
  createdAt: Date.now(),
  ttl: 5000
})

  console.log("Packets:", db.getAllActive())

  setTimeout(() => {
    db.cleanup()
    console.log("After cleanup:", db.getAllActive())
},  6000)  
}

main()

// touch: 2025-12-19T13:07:24

// touch: 2025-12-19T13:34:15

// touch: 2025-12-19T15:02:44

// touch: 2025-12-19T15:40:28

// touch: 2025-12-19T15:49:31

// touch: 2025-12-19T16:55:44

// touch: 2025-12-19T17:52:46

// touch: 2025-12-19T18:41:47

// touch: 2025-12-19T19:18:19

// touch: 2025-12-19T20:16:51

// touch: 2025-12-19T21:01:48

// touch: 2025-12-19T21:22:32

// touch: 2025-12-19T22:32:52

// touch: 2025-12-19T23:39:55

// touch: 2025-12-20T00:37:05

// touch: 2025-12-20T02:40:52

// touch: 2025-12-20T03:37:01

// touch: 2025-12-20T05:27:39

// touch: 2025-12-20T06:53:37

// touch: 2025-12-20T07:41:37

// 2025-12-20

// 2025-12-20

// 2025-12-21

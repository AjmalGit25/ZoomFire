
Workflow Structure

React + TypeScript
      │
      │ HTTP API
      ▼
Node + Express + TypeScript
      │
      │ WebSocket / Socket.IO
      ▼
Signaling Server
      │
      │ WebRTC signaling
      ▼
Browser ↔ Browser
   WebRTC media
(audio/video)



==================================================================================================

Normal REST routes

/api/auth
/api/users
/api/meetings
/api/meetings/:meetingId


Note: The audio/video does NOT travel through Express.

==================================================================================================

What does WebRTC need?
WebRTC needs a way for browsers to exchange connection information.

Alice Browser
     │
     │ offer
     ▼
Signaling Server
     │
     │ offer
     ▼
Bob Browser

Alice Browser
     │
     │ answer
     ▼
Signaling Server
     │
     │ answer
     ▼
Bob Browser

Then WebRTC establishes the actual connection:
Alice Browser  ═══════════════  Bob Browser
                  WebRTC
              🎤 Audio
              📹 Video


The signaling server doesn't normally carry the actual video stream.
For a multi-participant application, you'll generally use Socket.IO or WebSocket for signaling.

==================================================================================================

Project Structure

webrtc/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │
│   │   ├── controllers/
│   │   │   └── meeting.controller.ts
│   │   │
│   │   ├── models/
│   │   │   └── Meeting.ts
│   │   │
│   │   ├── routes/
│   │   │   └── meeting.routes.ts
│   │   │
│   │   ├── sockets/
│   │   │   └── meeting.socket.ts
│   │   │
│   │   ├── services/
│   │   │
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   └── ...
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── meeting/
    │   │   │   ├── VideoGrid.tsx
    │   │   │   ├── VideoTile.tsx
    │   │   │   ├── MeetingControls.tsx
    │   │   │   ├── ChatPanel.tsx
    │   │   │   └── ParticipantList.tsx
    │   │   │
    │   │   └── modal/
    │   │       └── JoinMeetingModal.tsx
    │   │
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   └── Meeting.tsx
    │   │
    │   ├── hooks/
    │   │   └── useWebRTC.ts
    │   │
    │   ├── context/
    │   │   └── MeetingContext.tsx
    │   │
    │   ├── services/
    │   │   ├── api.ts
    │   │   └── socket.ts
    │   │
    │   ├── types/
    │   │   └── meeting.ts
    │   │
    │   ├── App.tsx
    │   └── main.tsx
    │
    └── ...

==================================================================================================

React route = meeting room UI

Socket.IO needs the HTTP server, rather than treating it as an ordinary Express route.

A WebRTC application will usually go through a common application flow. Accessing the media devices, opening peer connections, discovering peers, and start streaming. 

WebRTC establishes the audio/video connection between participants, while Socket.IO helps participants discover and connect to each other.

WebRTC APIs
The WebRTC standard covers, on a high level, two different technologies: media capture devices and peer-to-peer connectivity.

Media capture devices includes video cameras and microphones, but also screen capturing "devices". For cameras and microphones, we use navigator.mediaDevices.getUserMedia() to capture MediaStreams. For screen recording, we use navigator.mediaDevices.getDisplayMedia() instead.

The peer-to-peer connectivity is handled by the RTCPeerConnection interface. This is the central point for establishing and controlling the connection between two peers in WebRTC.



==================================================================================================

Multi-participant changes the architecture:

             ┌───────────┐
             │ Signaling │
             │  Server   │
             └─────┬─────┘
                   │
       ┌───────────┼───────────┐
       │           │           │
       ▼           ▼           ▼
     Alice        Bob        Charlie
       │           │           │
       └───────────┼───────────┘
             WebRTC peers

Design with a basic mesh architecture, each participant maintains a separate RTCPeerConnection with the other participants.

For 3 users:

Alice ───── Bob
  \          /
   \        /
    ─Charlie

For 4 users:

Alice ─── Bob
  │ \     / │
  │  \   /  │
  │   \ /   │
Charlie ─── David

This is fine for learning and for a small prototype, but eventually a Zoom-scale architecture generally uses an SFU (Selective Forwarding Unit) rather than every browser sending media directly to every other participant.

Don't start with SFU. Build the mesh version first so you understand WebRTC.

==================================================================================================

Development order:

Phase 1 — UI

Home
  ↓
JoinMeetingModal
  ↓
/meeting/:meetingId
  ↓
Meeting UI

No WebRTC yet.

------------------------------------------------------------------------

Phase 2 — Local camera
Inside Meeting.tsx:
getUserMedia()
       ↓
localStream
       ↓
    <video>

At this point you should see your own camera.

------------------------------------------------------------------------

Phase 3 — Socket.IO

backend/src/sockets/meeting.socket.ts
frontend/src/services/socket.ts

Implement:
join-room
user-joined
user-left

------------------------------------------------------------------------

Phase 4 — Two-person WebRTC

Only:
Browser A ↔ Browser B

Implement:
offer
answer
ICE candidates

Then:
🎥 A sees B
🎥 B sees A

This is your first major milestone.

------------------------------------------------------------------------

Phase 5 — Multiple participants

Then change your architecture from:
const peerConnection = ...

to something conceptually like:

const peerConnections = new Map<string, RTCPeerConnection>();

because each remote participant needs their own peer connection in a mesh architecture.

------------------------------------------------------------------------

Phase 6 — Chat

Socket.IO:
send-message
      ↓
server
      ↓
room
      ↓
all participants

Then:
ChatPanel.tsx

------------------------------------------------------------------------

Phase 7 — Controls

Add:
🎤 mute/unmute
📹 camera on/off
🖥 screen sharing
💬 chat
👥 participants
🔴 leave

------------------------------------------------------------------------

Phase 8 — TURN server
This is something beginners often miss.

A STUN server helps discover network paths, but STUN alone doesn't guarantee connectivity.

Eventually you'll want:
ICE
├── STUN
└── TURN

For production, you'll need a TURN service/server for users behind restrictive NAT/firewalls.

==================================================================================================

Application Visualization:

                  ZEVIA
                    │
       ┌────────────┴────────────┐
       │                         │
   Application              Real-time
      layer                    layer
       │                         │
 Express + MongoDB          Socket.IO
       │                         │
 meetings/users             signaling
       │                         │
       └────────────┬────────────┘
                    │
                 WebRTC
                    │
          ┌─────────┴─────────┐
          │                   │
       Browser              Browser
          │                   │
       Camera              Camera
       Mic                 Mic







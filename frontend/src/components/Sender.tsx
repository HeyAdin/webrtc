import { useEffect, useState, type ReactElement } from "react"

export const Sender = (): ReactElement => {
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [pc, setPc] = useState<RTCPeerConnection | null>(null);
    useEffect(() => {
        const socket = new WebSocket('ws://localhost:8080');
        setSocket(socket);
        socket.onopen = () => {
            console.log('i am sending')
            socket?.send(JSON.stringify({ type: 'identifyAsSender' }))
        }
    }, [])

    const initiateConn = async () => {
        if (!socket) {
            alert('socket not available');
            return;
        }
        socket.onmessage = async (event) => {
            const message = JSON.parse(event.data);
            if (message.type === 'createAnswer') {
                await pc?.setRemoteDescription(message.sdp);
            }
            else if (message.type === 'iceCandidate') {
                await pc?.addIceCandidate(message.iceCandidate)
            }
        }
        const pc = new RTCPeerConnection();
        setPc(pc);
        pc.onicecandidate = async (event) => {
            if (event.candidate) {
                socket.send(JSON.stringify({
                    type: 'iceCandidate',
                    candidate: event.candidate
                }));
            }
        }
        pc.onnegotiationneeded = async () => {
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            socket.send(JSON.stringify({ type: 'createOffer', sdp: pc.localDescription }));
        }

        getCameraStreamAndSend(pc)
    }

    const getCameraStreamAndSend = (pc: RTCPeerConnection) => {
        navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
            const video = document.createElement('video');
            video.srcObject = stream;
            video.play();
            document.body.appendChild(video);
            stream.getTracks().forEach((track) => {
                pc.addTrack(track);
            })

        })
    }
    return <div>
        <button onClick={initiateConn}>Send Video</button>
    </div>
}
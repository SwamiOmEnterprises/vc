const peer = new Peer();

let localStream;

navigator.mediaDevices.getUserMedia({ audio: true })
  .then(stream => {
    localStream = stream;
  });

peer.on("open", id => {
  document.getElementById("create").onclick = () => {
    alert("Share this ID with your friend: " + id);
  };
});

peer.on("call", call => {
  call.answer(localStream);
  call.on("stream", remoteStream => {
    const audio = document.createElement("audio");
    audio.srcObject = remoteStream;
    audio.autoplay = true;
    document.body.appendChild(audio);
  });
});

document.getElementById("join").onclick = () => {
  const friendId = document.getElementById("joinId").value;
  const call = peer.call(friendId, localStream);

  call.on("stream", remoteStream => {
    const audio = document.createElement("audio");
    audio.srcObject = remoteStream;
    audio.autoplay = true;
    document.body.appendChild(audio);
  });
};

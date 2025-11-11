var gateway = `ws://${window.location.hostname}/ws`;
var websocket;

// Thêm sự kiện DOMContentLoaded để đảm bảo trang tải xong mới chạy
window.addEventListener('DOMContentLoaded', (event) => {
  onLoad();
});

function onLoad(event) {
  initWebSocket();
  initButton();
}

function initWebSocket() {
  console.log('Trying to open a WebSocket connection...');
  websocket = new WebSocket(gateway);
  websocket.onopen    = onOpen;
  websocket.onclose   = onClose;
  websocket.onmessage = onMessage; 
}

function onOpen(event) {
  console.log('Connection opened');
  // Bạn có thể gửi một tin nhắn "getState" để ESP32 trả về trạng thái ban đầu
  // Hoặc tốt hơn là ESP32 tự gửi trạng thái khi có kết nối mới (đã cập nhật trong code .ino)
}

function onClose(event) {
  console.log('Connection closed');
  setTimeout(initWebSocket, 2000);
}

function onMessage(event) {
  var state;
  if (event.data == "1"){
    state = "ON";
  }
  else{
    state = "OFF";
  }
  document.getElementById('state').innerHTML = state;
}

function initButton() {
  document.getElementById('button').addEventListener('click', toggle);
}

function toggle(){
  websocket.send('toggle');
}
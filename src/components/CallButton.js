// src/components/CallButton.js
export default function CallButton({coins,setCoins, startCall, endCall, calling}){
  return calling ? <button className="end-call" onClick={endCall}>End Call</button>
  : <button className="start-call" onClick={()=>{
      if(coins<100){alert("Not enough coins"); return;}
      startCall();
      setCoins(coins-100);
  }}>Start Call (100 🪙/min)</button>
}
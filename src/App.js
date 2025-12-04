import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';
import { useState, useEffect } from 'react';
import Button from './button';

function App() {
  const bankOne = [
    { id: "Heater-1", keyTrigger: "Q", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3" },
    { id: "Heater-2", keyTrigger: "W", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3" },
    { id: "Heater-3", keyTrigger: "E", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3" },
    { id: "Heater-4", keyTrigger: "A", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3" },
    { id: "Clap", keyTrigger: "S", url: "https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3" },
    { id: "Open-HH", keyTrigger: "D", url: "https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3" },
    { id: "Kick-n'-Hat", keyTrigger: "Z", url: "https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3" },
    { id: "Kick", keyTrigger: "X", url: "https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3" },
    { id: "Closed-HH", keyTrigger: "C", url: "https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3" }
  ];

  const bankTwo = [
    { id: "Chord-1", keyTrigger: "Q", url: "https://s3.amazonaws.com/freecodecamp/drums/Chord_1.mp3" },
    { id: "Chord-2", keyTrigger: "W", url: "https://s3.amazonaws.com/freecodecamp/drums/Chord_2.mp3" },
    { id: "Chord-3", keyTrigger: "E", url: "https://s3.amazonaws.com/freecodecamp/drums/Chord_3.mp3" },
    { id: "Shaker", keyTrigger: "A", url: "https://s3.amazonaws.com/freecodecamp/drums/Give_us_a_light.mp3" },
    { id: "Open-HH", keyTrigger: "S", url: "https://s3.amazonaws.com/freecodecamp/drums/Dry_Ohh.mp3" },
    { id: "Closed-HH", keyTrigger: "D", url: "https://s3.amazonaws.com/freecodecamp/drums/Bld_H1.mp3" },
    { id: "Punchy-Kick", keyTrigger: "Z", url: "https://s3.amazonaws.com/freecodecamp/drums/punchy_kick_1.mp3" },
    { id: "Side-Stick", keyTrigger: "X", url: "https://s3.amazonaws.com/freecodecamp/drums/side_stick_1.mp3" },
    { id: "Snare", keyTrigger: "C", url: "https://s3.amazonaws.com/freecodecamp/drums/Brk_Snr.mp3" }
  ];

  const [state, setState] = useState({
    power: true,
    display: "",
    sliderVal: 0.3,
    currentPadBank: bankOne,
    currentPadBankId: "Heater Kit",
  });

  // 🔌 Power Toggle
  function handlePowerChange() {
    setState(prev => ({
      ...prev,
      power: !prev.power,
      display: ""
    }));
  }

  // 🎚 Volume Slider
  function handleSliderChange(e) {
    if (!state.power) return;

    const value = parseFloat(e.target.value);
    setState(prev => ({
      ...prev,
      sliderVal: value,
      display: "Volume: " + Math.round(value * 100)
    }));
  }

  // 🔄 Switch Bank
  function handleBankChange() {
    if (!state.power) return;

    const newBankId = state.currentPadBankId === "Heater Kit" ? "Smooth Piano Kit" : "Heater Kit";
    const newBank = newBankId === "Heater Kit" ? bankOne : bankTwo;

    setState(prev => ({
      ...prev,
      currentPadBank: newBank,
      currentPadBankId: newBankId,
      display: newBankId
    }));
  }

  // 🔊 Play Sound
  function handlePlay(id, url) {
    const buttonEl = document.getElementById(id);
    buttonEl.style.marginTop = "13px";
    buttonEl.style.boxShadow = "grey 0px 3px";
    buttonEl.style.height = "77px";
    setTimeout(() => {
      buttonEl.style.backgroundColor = "";
      buttonEl.style.marginTop = "";
      buttonEl.style.boxShadow = "";
      buttonEl.style.height = "";
    }, 150);

    if (!state.power) return;

    const audio = new Audio(url);
    audio.volume = state.sliderVal;
    audio.play();

    buttonEl.style.backgroundColor = "orange";
    buttonEl.style.boxShadow = "orange 0px 3px";
    setState(prev => ({ ...prev, display: id }));

  }

  function handleKeyDown() {
    window.onkeydown = (e) => {
      state.currentPadBank.map(item => {
        if (e.key.toUpperCase() === item.keyTrigger) {
          handlePlay(item.id, item.url)
        }
      })
    }
  }
  handleKeyDown()
  return (
    <div className="inner-container" id="drum-machine">
      <div className="pad-bank">
        {state.currentPadBank.map(item => (
          <Button
            key={item.id}
            id={item.id}
            idAudio={item.keyTrigger}
            url={item.url}
            handlePlay={() => handlePlay(item.id, item.url)}
            disabled={!state.power}
          />
        ))}
      </div>

      <div className="logo">
        <div className="inner-logo">FCC&nbsp;</div>
        <i className="fa-brands fa-free-code-camp inner-logo"></i>
      </div>

      <div className="controls-container">
        <div className="control">
          <p>Power</p>
          <div className="select" onClick={handlePowerChange}>
            <div className="inner" style={{ float: state.power ? "right" : "left" }}></div>
          </div>
        </div>

        <p id="display">{state.display}</p>

        <div className="volume-slider">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={state.sliderVal}
            onChange={handleSliderChange}
          />
        </div>

        <div className="control">
          <p>Bank</p>
          <div className="select" onClick={handleBankChange}>
            <div className="inner" style={{ float: state.currentPadBankId === "Heater Kit" ? "left" : "right" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
export default function Button({ id, idAudio, url, handlePlay, disabled }) {
  return (
    <div
      className={`drum-pad`}
      id={id}
      onClick={handlePlay}
    >
      <audio className="clip" id={idAudio} src={url} preload="auto"></audio>
      {idAudio}
    </div>
  );
}
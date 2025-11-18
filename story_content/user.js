function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6Ojl4vcl4Z6":
        Script1();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgSongku');
audio.src="opening.mp3";
audio.load();
audio.play();
audio.volume=0.8;
}


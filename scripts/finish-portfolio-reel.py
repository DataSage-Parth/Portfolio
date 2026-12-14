import asyncio
import json
import pathlib
import subprocess
import shutil
import edge_tts

out=pathlib.Path("reel-output")
meta=json.loads((out/"capture.json").read_text())
duration=meta["duration"]
segments=[
 (0.3,6.0,"Hi, I'm Parth Sharma. And this is my interactive portfolio."),
 (6.9,5.8,"I wanted to build something different. An ocean that tells my story."),
 (13.4,7.3,"Here is the harbor, where every boat represents a project I've built."),
 (21.6,4.7,"Explore the communities and learning platforms I've worked on."),
 (26.9,4.3,"And the milestones I've reached along the way."),
 (32.1,3.3,"Get in touch, or explore my résumé."),
 (36.0,6.6,"Everything is connected in one ocean. Ready to dive in?")
]
voice="en-IN-PrabhatNeural"
def run(*args):
 subprocess.run([str(a) for a in args],check=True)
def probe(path):
 return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",str(path)]))
async def synth():
 mode="Microsoft neural voice: "+voice
 try:
  for i,(_,_,line) in enumerate(segments):
   await asyncio.wait_for(edge_tts.Communicate(line,voice,rate="-2%").save(str(out/f"voice-{i}.mp3")),timeout=18)
 except Exception as e:
  print("Neural voice unavailable:",e)
  mode="Offline synthesized English (India) voice"
  for i,(_,_,line) in enumerate(segments):
   wav=out/f"voice-{i}.wav"
   run("espeak-ng","-v","en-in","-s","150","-p","45","-w",wav,line)
   run("ffmpeg","-y","-loglevel","error","-i",wav,out/f"voice-{i}.mp3")
 return mode
mode=asyncio.run(synth())
args=["ffmpeg","-y","-loglevel","error","-ss",str(meta["trim"]),"-i",str(out/"capture.webm")]
for i in range(len(segments)):
 args+=["-i",str(out/f"voice-{i}.mp3")]
filters=[]
for i,(start,span,_) in enumerate(segments):
 length=probe(out/f"voice-{i}.mp3")
 speed=max(1.0,length/(span-.12))
 filters.append(f"[{i+1}:a]aresample=48000,atempo={speed:.4f},adelay={round(start*1000)}:all=1[a{i}]")
filters.append("".join(f"[a{i}]" for i in range(len(segments)))+f"amix=inputs={len(segments)}:duration=longest:normalize=0,alimiter=limit=.88,apad,atrim=duration={duration}[voice]")
run(*args,"-filter_complex",";".join(filters),"-map","0:v:0","-map","[voice]","-vf","scale=1080:1920:flags=lanczos,setsar=1,fps=30,tpad=stop_mode=clone:stop_duration=1","-t",duration,"-c:v","libx264","-preset","fast","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart",out/"Parth-Sharma-Portfolio-Reel.mp4")
(out/"narration.txt").write_text("\n".join(f"{s:.1f}s — {line}" for s,_,line in segments)+"\n",encoding="utf-8")
(out/"render-info.txt").write_text(f"Source: {meta['site']} (live browser capture)\nResolution: 1080x1920\nDuration: {duration}s\nVoice: {mode}\nNo generated UI, external scenery or stock footage.\n",encoding="utf-8")
print((out/"render-info.txt").read_text())

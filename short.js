import { awards, education, experience, extra, skills, speaker } from './data.js'
import { render } from './render.js'

const short = {
  skills,
  education: [education.ku],
  experience: [experience.nansen, experience.apeboard, experience.scb10x],
  speaker: [
    speaker.riseRethink,
    speaker.blockchainThailand,
    speaker.thaiProgrammer,
    speaker.kuBlockchain,
    speaker.devsSpeak,
  ],
  awards: [awards.thairath, awards.siriventure, awards.tesco, awards.ywc],
  extra: [extra.msp, extra.yeah],
}

render(short)

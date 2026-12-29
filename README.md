<a id="readme-top"></a>

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
[![LinkedIn][linkedin-shield]][linkedin-url]

<div align="center">
  <h1>Language Mirror</h1>
  <p><b>Practice speaking a language out loud with an AI tutor who has a hometown, a personality, and no patience for fake praise.</b></p>
  <p>
    <a href="https://youtu.be/PTNjjaommXQ"><strong>View Demo »</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/omunite215/Project_Language_Mirror/issues/new?labels=bug">Report Bug</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/omunite215/Project_Language_Mirror/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li><a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#architecture">Architecture</a></li>
      </ul>
    </li>
    <li><a href="#features">Features</a>
      <ul>
        <li><a href="#languages-and-tutors">Languages and Tutors</a></li>
        <li><a href="#security">Security</a></li>
      </ul>
    </li>
    <li><a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
        <li><a href="#tests">Tests</a></li>
        <li><a href="#deployment">Deployment</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

<p align="center"><a href="https://youtu.be/PTNjjaommXQ"><img src="frontend/public/demo-video.jpg" alt="Watch the Language Mirror demo video: a learner says Come stai and Sofia, the tutor from Florence, gives feedback" width="800" /></a></p>

<p align="center"><a href="https://youtu.be/PTNjjaommXQ">Watch the 3-minute demo on YouTube</a></p>

Language Mirror is a voice-first language tutor for Italian, Spanish, French, German, and Japanese. You pick a regional dialect, speak into your microphone, and the tutor transcribes what you said, corrects it, and answers out loud with English subtitles.

It is for learners who already know some vocabulary but freeze when they have to speak. Each of the 15 tutors has a region, a way of talking, and a standing order to be honest: if you got it wrong, they say so and explain why.

Built for the **AI Partner Catalyst: Accelerate Innovation** hackathon with Google Cloud and ElevenLabs.

> **Status:** the hosted app is paused because its API quotas are used up. Watch the [demo video](https://youtu.be/PTNjjaommXQ), or run the app locally with your own keys.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

**Frontend**

[![Next][Next-badge]][Next-url]
[![React][React-badge]][React-url]
[![TypeScript][TS-badge]][TS-url]
[![MUI][MUI-badge]][MUI-url]
[![GSAP][GSAP-badge]][GSAP-url]
[![React Query][RQ-badge]][RQ-url]
[![Bun][Bun-badge]][Bun-url]

**Backend**

[![Python][Python-badge]][Python-url]
[![FastAPI][FastAPI-badge]][FastAPI-url]
[![Google Gemini][Gemini-badge]][Gemini-url]
[![Google Cloud][GCP-badge]][GCP-url]
[![ElevenLabs][ElevenLabs-badge]][ElevenLabs-url]
[![Docker][Docker-badge]][Docker-url]
[![Pytest][Pytest-badge]][Pytest-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Architecture

<p align="center"><img src="frontend/public/architecture.png" alt="Architecture diagram: the Next.js browser app sends recorded audio to a FastAPI backend, which calls Google Speech-to-Text, Google Cloud Translation, Gemini, and ElevenLabs, then streams results back over server-sent events" width="900" /></p>

One recording is one `POST /converse` request. The backend runs five steps and streams each result as a server-sent event, so the transcript appears before the voice is ready:

1. **Transcribe** the audio with Google Speech-to-Text.
2. **Check the language** with Google Cloud Translation. If you spoke the wrong one, the tutor calls it out and Gemini is never called.
3. **Write the reply** with Gemini, using the tutor's persona and the last two turns.
4. **Translate** the reply into English subtitles.
5. **Synthesize** the reply as speech with ElevenLabs.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Features

- **Spoken conversations.** Record in the browser and hear the tutor answer.
- **Honest corrections.** One main correction per turn, with the reason behind it.
- **Wrong-language detection.** Speak English in an Italian lesson and the tutor asks you to try again.
- **English subtitles** under every reply, plus cultural notes when they are relevant.
- **Live progress** for each step while the tutor is thinking.
- **Model fallback.** If one Gemini model is out of quota or unavailable, the next one is tried.
- **Dark, light, and system themes**, with a layout that works on phones and desktops.

### Languages and Tutors

| Language | Dialects | Tutors |
| --- | --- | --- |
| Italian | Tuscan, Roman, Neapolitan | Sofia, Marco, Giuseppe |
| Spanish | Castilian, Mexican, Argentine | Carmen, Carlos, Martín |
| French | Parisian, Quebec, Southern | Amélie, Jean-Pierre, Pierre |
| German | Hochdeutsch, Bavarian, Austrian | Anna, Hans, Wolfgang |
| Japanese | Tokyo, Osaka, Kyoto | Yuki, Kenji, Haruka |

Dialect shows up in each tutor's vocabulary, slang, and personality. The 15 tutors share three ElevenLabs voices.

### Security

- API keys stay on the server. The browser only talks to the FastAPI backend.
- CORS allows named origins only, and never with credentials.
- `/greeting` and `/converse` are limited to 20 requests per minute per IP, and forged `X-Forwarded-For` values are ignored.
- Uploads are capped at 10 MB and must be WebM audio. Languages come from a fixed list.
- Learner speech is sent to Gemini as data, separate from the system instructions, and replies must match a JSON schema.
- Transcripts and conversation history are kept out of server logs and URLs, and upstream errors are never shown to clients.
- Both apps send a Content Security Policy, HSTS, and anti-framing headers. The container runs as a non-root user.

The API has no user accounts, so anyone who can reach a public deployment can spend its quota. Set billing limits with each provider before you deploy.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) 1.3+ and [Node.js](https://nodejs.org) 20.9+
- [Python](https://www.python.org) 3.11+
- A [Google Cloud](https://console.cloud.google.com) project with the Speech-to-Text and Cloud Translation APIs enabled, and a service account key
- A [Gemini API key](https://aistudio.google.com/apikey)
- An [ElevenLabs](https://elevenlabs.io) API key

### Installation

1. Clone the repo.

   ```bash
   git clone https://github.com/omunite215/Project_Language_Mirror.git
   cd Project_Language_Mirror
   ```

2. Start the backend. It runs on `http://localhost:8080`.

   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate   # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   cp .env.example .env       # then add your keys
   python main.py
   ```

3. In a second terminal, start the frontend. It runs on `http://localhost:3000`.

   ```bash
   cd frontend
   bun install
   cp .env.example .env.local
   bun dev
   ```

**Backend variables** (`backend/.env`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `GOOGLE_CLOUD_PROJECT` | Yes | Google Cloud project ID |
| `GOOGLE_APPLICATION_CREDENTIALS` | Locally | Path to the service account JSON file |
| `GEMINI_API_KEY` | Yes | Tutor replies |
| `ELEVENLABS_API_KEY` | Yes | Tutor voices |
| `ALLOWED_ORIGINS` | In production | Comma-separated origins allowed to call the API |
| `ENABLE_DOCS` | No | `true` serves Swagger UI at `/docs` |
| `GEMINI_MODELS` | No | Comma-separated models to try, in order |
| `TRUSTED_PROXY_HOPS` | No | Proxies that append to `X-Forwarded-For`. Defaults to 1 on Cloud Run, 0 elsewhere |

**Frontend variable** (`frontend/.env.local`): `NEXT_PUBLIC_API_URL` is the backend URL. It is read at build time.

### Tests

The backend tests fake every paid API, so they need no keys.

```bash
cd backend
pip install -r requirements-dev.txt
pytest
```

```bash
cd frontend
bun run typecheck
bun run lint
bun run build
```

### Deployment

**Backend on Google Cloud Run.** Store both keys in [Secret Manager](https://cloud.google.com/run/docs/configuring/services/secrets) first, so they never appear in the service configuration.

```bash
cd backend
gcloud run deploy language-mirror-api \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --max-instances 2 \
  --set-env-vars "ALLOWED_ORIGINS=https://your-frontend.example" \
  --set-secrets "GEMINI_API_KEY=gemini-api-key:latest,ELEVENLABS_API_KEY=elevenlabs-api-key:latest"
```

**Frontend on Vercel.** Set `NEXT_PUBLIC_API_URL` to the Cloud Run URL in the project settings, then:

```bash
cd frontend
bunx vercel --prod
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Usage

<p align="center"><img src="frontend/public/demo-light.png" alt="Language Mirror in light mode, showing the conversation panel, tutor card, and microphone button" width="800" /></p>

1. Choose a language and dialect from the picker in the header.
2. Press the speaker icon on the tutor card to hear their greeting.
3. Tap the microphone, speak, and tap again to stop.
4. Read the correction under your message, then listen to the reply.
5. Keep going. The tutor remembers your last two exchanges.

Use a recent version of Chrome, Edge, or Firefox. Recording needs HTTPS or `localhost`.

| Endpoint | Method | Description |
| --- | --- | --- |
| `/health` | GET | Service status and version |
| `/languages` | GET | All languages with their dialects |
| `/dialects/{language}` | GET | Dialects and tutor personalities for one language |
| `/greeting` | GET | A tutor's greeting, with audio when `include_audio=true` |
| `/converse` | POST | One spoken turn, answered as a server-sent event stream |

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contributing

Contributions make the open-source community a great place to learn and build. Any contributions you make are **greatly appreciated**.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

See the [open issues](https://github.com/omunite215/Project_Language_Mirror/issues) for proposed features and known issues.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Contact

Om Patel

[![GitHub][github-shield]][github-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![Instagram][instagram-shield]][instagram-url]
[![Portfolio][portfolio-shield]][portfolio-url]
[![Email][email-shield]][email-url]

Project link: [https://github.com/omunite215/Project_Language_Mirror](https://github.com/omunite215/Project_Language_Mirror)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

## Acknowledgments

- [Google Cloud](https://cloud.google.com) for Speech-to-Text, Translation, and Gemini
- [ElevenLabs](https://elevenlabs.io) for multilingual voice synthesis
- [Anthropic Claude](https://www.anthropic.com) for pair programming
- [Best README Template](https://github.com/othneildrew/Best-README-Template)
- [Shields.io](https://shields.io)
- [Simple Icons](https://simpleicons.org) for tech-stack logos

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<div align="center">
  <br />
  <img src="frontend/public/mylogo.png" alt="Om Patel logo" width="200" />
  <p><sub>Built by Om Patel</sub></p>
</div>

[contributors-shield]: https://img.shields.io/github/contributors/omunite215/Project_Language_Mirror.svg?style=for-the-badge
[contributors-url]: https://github.com/omunite215/Project_Language_Mirror/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/omunite215/Project_Language_Mirror.svg?style=for-the-badge
[forks-url]: https://github.com/omunite215/Project_Language_Mirror/network/members
[stars-shield]: https://img.shields.io/github/stars/omunite215/Project_Language_Mirror.svg?style=for-the-badge
[stars-url]: https://github.com/omunite215/Project_Language_Mirror/stargazers
[issues-shield]: https://img.shields.io/github/issues/omunite215/Project_Language_Mirror.svg?style=for-the-badge
[issues-url]: https://github.com/omunite215/Project_Language_Mirror/issues
[license-shield]: https://img.shields.io/github/license/omunite215/Project_Language_Mirror.svg?style=for-the-badge
[license-url]: https://github.com/omunite215/Project_Language_Mirror/blob/main/LICENSE
[github-shield]: https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white
[github-url]: https://github.com/omunite215
[linkedin-shield]: https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white
[linkedin-url]: https://www.linkedin.com/in/om-patel-ai
[instagram-shield]: https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white
[instagram-url]: https://www.instagram.com/_21omp/
[portfolio-shield]: https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white
[portfolio-url]: https://portfolio-jade-gamma-13.vercel.app
[email-shield]: https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white
[email-url]: mailto:omunite21@gmail.com

[Next-badge]: https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white
[Next-url]: https://nextjs.org
[React-badge]: https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev
[TS-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TS-url]: https://www.typescriptlang.org
[MUI-badge]: https://img.shields.io/badge/MUI_9-007FFF?style=for-the-badge&logo=mui&logoColor=white
[MUI-url]: https://mui.com
[GSAP-badge]: https://img.shields.io/badge/GSAP-0AE448?style=for-the-badge&logo=gsap&logoColor=black
[GSAP-url]: https://gsap.com
[RQ-badge]: https://img.shields.io/badge/React_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white
[RQ-url]: https://tanstack.com/query
[Bun-badge]: https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white
[Bun-url]: https://bun.sh
[Python-badge]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org
[FastAPI-badge]: https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white
[FastAPI-url]: https://fastapi.tiangolo.com
[Gemini-badge]: https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white
[Gemini-url]: https://ai.google.dev
[GCP-badge]: https://img.shields.io/badge/Google_Cloud-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white
[GCP-url]: https://cloud.google.com
[ElevenLabs-badge]: https://img.shields.io/badge/ElevenLabs-000000?style=for-the-badge&logo=elevenlabs&logoColor=white
[ElevenLabs-url]: https://elevenlabs.io
[Docker-badge]: https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white
[Docker-url]: https://www.docker.com
[Pytest-badge]: https://img.shields.io/badge/Pytest-0A9EDC?style=for-the-badge&logo=pytest&logoColor=white
[Pytest-url]: https://pytest.org

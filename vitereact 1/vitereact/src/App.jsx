function App() {
  return (
    <>
      <Cimsor></Cimsor>
      <Kontener></Kontener>
      <Felsorolas></Felsorolas>
      <Lassuf></Lassuf>
      <Kepek></Kepek>
      <Lista></Lista>
      <Footer></Footer>
    </>
  );
}

export default App;

const Cimsor = () => {
  return (
    <>
      <header className="container py-4">
        <div className="d-flex justify-content-between align-items-center">
          <h1 className="h3 mb-0">Top 5 Frontend technológia</h1>
          <small className="text-muted">Webfejlesztés — Összefoglaló</small>
        </div>
      </header>
    </>
  );
};

const Kontener = () => {
  return (
    <>
      <main className="container mb-5">
        <section className="jumbotron mb-4 shadow-sm">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h2 className="display-6">
                Az öt legnépszerűbb frontend technológia — tanulóknak
              </h2>
              <p className="lead">
                Gyakorlati, céltudatos áttekintő fejlesztőknek és tanulóknak:
                miért választják ezeket a technológiákat, milyen eszközök és
                munkafolyamatok kapcsolódnak hozzájuk, és milyen kezdő projektek
                segítik a tanulást.
              </p>
              <ul>
                <li>
                  Fókusz: komponensek, állapotkezelés, build toolok és
                  tesztelés.
                </li>
                <li>
                  Gyors tippek: kezdj TypeScript-tel, használd a hivatalos
                  CLI-ket és sandboxokat (CodeSandbox/StackBlitz).
                </li>
              </ul>
            </div>
            <div className="col-md-4 text-center">
              <img
                src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg"
                alt="frontend illustration"
                className="img-fluid rounded"
                style={{ height: "96px", width: "auto" }}
              ></img>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

const Felsorolas = () => {
  return (
    <>
       <main className="container mb-5">
        <section class="mb-4">
          <h3>Gyors felsorolás</h3>
          <ul class="list-group rounded shadow">
            <li class="list-group-item">
              React — Komponens-alapú könyvtár a nagy alkalmazásokhoz
            </li>
            <li class="list-group-item">
              Angular — Teljes funkcionalitású keretrendszer (Google támogatás)
            </li>
            <li class="list-group-item">
              Vue.js — Könnyen tanulható, reaktív keretrendszer
            </li>
            <li class="list-group-item">
              Svelte — Fordítás idején optimalizált, kis futtatható méret
            </li>
            <li class="list-group-item">
              TypeScript / Vanilla JavaScript — Típusbiztonság és alapok
            </li>
          </ul>
        </section>
      </main>
    </>
  );
};

const Lassuf = () => {
  return (
    <>
     <main className="container mb-5">
      <section class="mb-4">
        <h3>Összehasonlító táblázat</h3>
        <div class="card shadow rounded">
          <div class="table-responsive">
            <table class="table table-bordered mb-0 bg-white rounded">
              <thead class="table-light">
                <tr>
                  <th>Technológia</th>
                  <th>Tanulási görbe</th>
                  <th>Teljesítmény</th>
                  <th>Legjobb felhasználási terület</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>React</strong></td>
                  <td>Közepes</td>
                  <td>Magas (virtuális DOM)</td>
                  <td>Interaktív SPA-k, nagy ökoszisztéma</td>
                </tr>
                <tr>
                  <td><strong>Angular</strong></td>
                  <td>Meredek</td>
                  <td>Magas (teljes keretrendszer)</td>
                  <td>Vállalati alkalmazások, nagy szervezetek</td>
                </tr>
                <tr>
                  <td><strong>Vue.js</strong></td>
                  <td>Könnyű–közepes</td>
                  <td>Magas</td>
                  <td>Gyors prototípusok, közepes méretű projektek</td>
                </tr>
                <tr>
                  <td><strong>Svelte</strong></td>
                  <td>Könnyű</td>
                  <td>Nagyon magas (kompiled output)</td>
                  <td>Teljesítménykritikus kis és közepes appok</td>
                </tr>
                <tr>
                  <td><strong>TypeScript / Vanilla JS</strong></td>
                  <td>Könnyű–közepes</td>
                  <td>Változó (JS engine függő)</td>
                  <td>Általános cél, kódbázis tisztasága és skálázhatóság</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
  </main>
    </>
  );
};


const Kepek = () => {
  return (
    <>
       <main className="container mb-5">
       <section class="mb-4">
        <h3>Képes bemutató</h3>
        <div class="row g-3 row-cols-1 row-cols-md-5">
          <div class="col">
            <div class="card tech-card h-100 shadow">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" class="card-img-top" alt="React logo illustration"></img>
              <div class="card-body">
                <h5 class="card-title">React</h5>
                <p class="card-text">Komponens-alapú könyvtár: JSX, Hooks, virtuális DOM. Gyakori eszközök: React Router, Zustand/Redux, Next.js. Kezdő projekt: Todo-alkalmazás, komponens könyvtár építése.</p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card tech-card h-100 shadow">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg" class="card-img-top" alt="Angular illustration"></img>
              <div class="card-body">
                <h5 class="card-title">Angular</h5>
                <p class="card-text">Teljes körű keretrendszer TypeScript-tel: DI, RxJS, erős szerkezet nagy projektekhez. Kezdő projekt: egyszerű CRUD alkalmazás Angular CLI-vel.</p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card tech-card h-100 shadow">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vuejs/vuejs-original.svg" class="card-img-top" alt="Vue illustration"></img>
              <div class="card-body">
                <h5 class="card-title">Vue.js</h5>
                <p class="card-text">Progresszív keretrendszer: Options API és Composition API, Vuex/Pinia állapotkezelés. Kezdj egy komponens alapú UI klónnal.</p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card tech-card h-100 shadow">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/svelte/svelte-original.svg" class="card-img-top" alt="Svelte illustration"></img>
              <div class="card-body">
                <h5 class="card-title">Svelte</h5>
                <p class="card-text">Compile-time megközelítés: kevesebb runtime kód, egyszerű reaktivitás. Kezdő projekt: lassan növekvő interaktív widgetek és teljesítményprofilozás.</p>
              </div>
            </div>
          </div>
          <div class="col">
            <div class="card tech-card h-100 shadow">
              <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" class="card-img-top" alt="TypeScript illustration"></img>
              <div class="card-body">
                <h5 class="card-title">TypeScript / Vanilla JS</h5>
                <p class="card-text">TypeScript: típusok, interfészek, tsc, jobb szerzői eszközök és refaktorálás. Kezdj egy kicsi, tipizált projektet és tanuld meg az ESLint + Prettier workflow-t.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      </main>
    </>
  );
};

const Lista = () => {
  return (
    <>
       <main className="container mb-5">
      <section class="mb-5">
        <h3>Ajánlott források és tanulási útvonal (tanulóknak)</h3>
        <ol class="list-group list-group-numbered shadow">
          <li class="list-group-item"><strong>Hivatalos dokumentáció:</strong> React, Angular, Vue, Svelte és a TypeScript hivatalos oldalai — mindig ez legyen az első forrásod.</li>
          <li class="list-group-item"><strong>MDN Web Docs:</strong> alapok (HTML, CSS, JavaScript) és modernebb API-k mélyen és gyakorlatiasan.</li>
          <li class="list-group-item"><strong>Gyakorlati platformok:</strong> Frontend Mentor (UI klónok), freeCodeCamp, Codecademy, és Udemy projekt-alapú kurzusok.</li>
          <li class="list-group-item"><strong>Sandboxok és kísérletezés:</strong> CodeSandbox, StackBlitz, GitHub Codespaces — gyors prototipizálás és megosztás.</li>
          <li class="list-group-item"><strong>Forráskódok olvasása:</strong> nyílt forráskódú projektek GitHub-on — tanulj meg olvasni és hozzájárulni.</li>
          <li class="list-group-item"><strong>Fejlesztői eszközök:</strong> Chrome/Firefox DevTools, ESLint, Prettier, tsconfig és bundlerek (Vite, Webpack).</li>
          <li class="list-group-item"><strong>Gyakorlat:</strong> építs SPA-kat, klónozz UI-kat, írj unit/integration teszteket, és deploy-olj egy honlapot (Netlify, Vercel).</li>
        </ol>
      </section>
      </main>
    </>
  );
};

const Footer = () => {
  return (
    <>
       <main className="container mb-5">
     <footer class="py-4 mt-auto">
      <div class="container d-flex justify-content-between align-items-center">
        <small>&copy; 2025 — Frontend összefoglaló</small>
        <div>
          <a href="#" class="text-decoration-none text-light me-3">Kapcsolat</a>
          <a href="#" class="text-decoration-none text-light">Adatvédelem</a>
        </div>
      </div>
    </footer>
   <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

      </main>
    </>
  );
}


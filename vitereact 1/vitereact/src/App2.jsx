<div className="container">
        <div className="row">
          <div className="col-sm-12">
            <Cimsor />
          </div>
          <div className="col-sm-12">
            <Bekezdes></Bekezdes>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-6">
            <img
              className="img-fluid w-100"
              src="https://picsum.photos/600/400?random=1"
            />
          </div>
          <div className="col-sm-6">
            <img
              className="img-fluid w-100"
              src="https://picsum.photos/600/400?random=2"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-sm-4">
            <SorLista></SorLista>
          </div>
          <div className="col-sm-4">
            <RendezetlenLista></RendezetlenLista>
          </div>
          <div className="col-sm-4">
            <Tablazat></Tablazat>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

const Cimsor = () => {
  return (
    <>
      <h1>Top 5 frontend technológia</h1>
    </>
  );
};

const Bekezdes = () => {
  return (
    <>
      <p>Ez egy bekezdés lesz...</p>
    </>
  );
};

const Lista = () => {
  return (
    <>
      <ol className="list-group">
        <li className="list-group-item">Első</li>
        <li className="list-group-item">Második</li>
        <li className="list-group-item">Harmadik</li>
      </ol>
    </>
  );
};

const SorLista = () => {
  return (
    <>
      <ol className="list-group">
        <li className="list-group-item">Első</li>
        <li className="list-group-item">Második</li>
        <li className="list-group-item">Harmadik</li>
      </ol>
    </>
  );
};

const RendezetlenLista = () => {
  return (
    <>
      <ul className="list-group">
        <li className="list-group-item">Első</li>
        <li className="list-group-item">Második</li>
        <li className="list-group-item">Harmadik</li>
      </ul>
    </>
  );
};

const Tablazat = () => {
  return (
    <>
      <table className="tabla table-bordered">
        <tr>
          <th>Card</th>
          <th>Elixir</th>
          <th>Evo</th>
        </tr>
        <tr>
          <td>Mega Knight</td>
          <td>7</td>
          <td>Evo Mega Knight</td>
        </tr>
        <tr>
          <td>Baby dragon</td>
          <td>4</td>
          <td>Evo Baby dragon</td>
        </tr>
      </table>
    </>
  );
};

const Navigacio = () => {
  return (
    <>
      <nav class="navbar navbar-expand-sm bg-dark navbar-dark">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            Logo
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapsibleNavbar"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="collapsibleNavbar">
            <ul class="navbar-nav">
              <li class="nav-item">
                <a class="nav-link" href="#">
                  Link
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">
                  Link
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">
                  Link
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
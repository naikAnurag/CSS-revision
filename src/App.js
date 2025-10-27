import "./App.css";
import image from "./images/image";
function App() {
  return (
    <div className="App">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="header">
      <h3 className="title">Header</h3>
    </div>
  );
}

function Main() {
  return (
    <div className="main">
      <h3 className="title">Cat photo gallary</h3>
      <div className="m-content">
        <Content image={image.cat} />
        <Content image={image.cat1} />
        <Content image={image.cat2} />
        <Content image={image.cat3} />
        <Content image={image.cat4} />
        <Content image={image.cat5} />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="footer">
      <h4 className="title">Footer</h4>
    </div>
  );
}

function Content({ image }) {
  return (
    <div className="content">
      <img src={image} alt="cat-photo"></img>
    </div>
  );
}

export default App;

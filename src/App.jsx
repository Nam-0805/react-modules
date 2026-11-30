import "./App.css";
import {Header, MainContent, Footer, ProductSection, FAQ} from "./component/Components.jsx";
import { Button } from "./components/common/Button.jsx";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
      <ProductSection />
      <FAQ />
      <Button/>/
    </div>
  );
}

export default App;

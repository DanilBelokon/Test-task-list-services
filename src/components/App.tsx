import {ServiceList} from "./ServiceList/ServiceList";
import styles from "./App.module.css";
import {OrderList} from "./OrderList/OrderList";
import {useState} from "react";
import type {Service} from "../interfaces/service.interfece";

function App() {
  const [featuredServices, setfeaturedServices] = useState<Service[] | null>(
    null
  );
  return (
    <div className={styles.app}>
      <div className={styles.appContainer}>
        <ServiceList
          featuredServices={featuredServices}
          onClick={setfeaturedServices}
        ></ServiceList>
        <OrderList featuredServices={featuredServices}></OrderList>
      </div>
    </div>
  );
}

export default App;

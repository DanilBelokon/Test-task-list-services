import type {Service} from "../../interfaces/service.interfece";
import styles from "./ServiceList.module.css";

const db: Service[] = [
  {
    id: 1,
    name: "Приоритетная посадка",
    price: 1500,
  },
  {
    id: 2,
    name: "Дополнительный багаж",
    price: 2500,
  },
  {
    id: 3,
    name: "Место у аварийного выхода",
    price: 3000,
  },
  {
    id: 4,
    name: "Премиум питание",
    price: 2000,
  },
  {
    id: 5,
    name: "Страхование путешествия",
    price: 1800,
  },
  {
    id: 6,
    name: "Бизнес-лаунж",
    price: 3500,
  },
  {
    id: 7,
    name: "Wi-Fi на борту",
    price: 1200,
  },
  {
    id: 8,
    name: "Трансфер в аэропорт",
    price: 2800,
  },
];

export function ServiceList({
  featuredServices,
  onClick,
}: {
  featuredServices: Service[] | null;
  onClick: (service: Service[]) => void;
}) {
  return (
    <div className={styles.service}>
      <div className={styles.headerServiceList}>
        <h2>Список услуг</h2>
      </div>
      {db.map((elem) => (
        <div className={styles.card} key={elem.id}>
          <div>{elem.name}</div>
          <div>{elem.price}</div>
          <button
            onClick={() => {
              if (featuredServices) {
                if (!featuredServices.some((e) => e.id === elem.id)) {
                  console.log(1);
                  onClick([...featuredServices, elem]);
                }
              } else {
                onClick([elem]);
              }
            }}
            className={styles.btn}
          >
            Добавить
          </button>
        </div>
      ))}
    </div>
  );
}

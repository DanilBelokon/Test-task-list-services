import type {Service} from "../../interfaces/service.interfece";
import styles from "./OrderList.module.css";

export function OrderList({
  featuredServices,
}: {
  featuredServices: Service[] | null;
}) {
  return (
    <div className={styles.order}>
      <div className={styles.headerOrderList}>
        <h2>Итого</h2>
        <div className={styles.total}>
          Общая сумма: {featuredServices ? featuredServices.length : 0}
        </div>
        <button className={styles.btn}>Оформить заказ</button>
      </div>
      <div>
        {featuredServices && (
          <div>
            {featuredServices.map((elem) => (
              <div key={elem.id} className={styles.orderItems}>
                <div>{elem.name}</div>
                <div>{elem.price}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

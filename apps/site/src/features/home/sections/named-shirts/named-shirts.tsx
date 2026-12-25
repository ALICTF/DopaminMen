import { ShirtPicker } from './shirt-picker';
import styles from './named-shirts.module.css';

export function NamedShirts() {
  return (
    <section className={styles.section} id="shirts">
      <ShirtPicker>
        <h2 className={styles.title}>هر پیراهن دوپامین یک اسم دارد</h2>
        <p className={styles.lead}>
          برای استعلام موجودی، ثبت سفارش یا شارژ مجدد، کافی است اسم مدل را بفرستید. روی عکس‌ها بزنید
          تا هر پیراهن را در تن ببینید.
        </p>
      </ShirtPicker>
    </section>
  );
}

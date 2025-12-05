import styles from "./Button.module.css";

export const Button = (buttonProps) => {
  return <button className={styles.button} {...buttonProps} />;
};

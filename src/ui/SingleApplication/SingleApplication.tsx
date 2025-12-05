import React from "react";
import styles from "./SingleApplication.module.css";

const currencyFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
});
const dateFormatter = new Intl.DateTimeFormat('en-GB');

const SingleApplication = ({ application }) => {
  return (
    <div className={styles.SingleApplication}>
      <div className={styles.cell}>
        <sub>Company</sub>
        {application.company}
      </div>
      <div className={styles.cell}>
        <sub>Name</sub>
        {application.first_name} {application.last_name}
      </div>
      <div className={styles.cell}>
        <sub>Email</sub>
        <a href={`mailto:${application.email}`}>{application.email}</a>
      </div>
      <div className={styles.cell}>
        <sub>Loan Amount</sub>
        {currencyFormatter.format(Number(application.loan_amount))}
      </div>
      <div className={styles.cell}>
        <sub>Application Date</sub>
        {dateFormatter.format(new Date(application.date_created))}
      </div>
      <div className={styles.cell}>
        <sub>Expiry date</sub>
        {dateFormatter.format(new Date(application.expiry_date))}
      </div>
    </div>
  );
};

export default SingleApplication;

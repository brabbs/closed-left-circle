import { useEffect, useState } from "react";
import SingleApplication from "../SingleApplication/SingleApplication";
import { Button } from "../Button/Button";
import styles from "./Applications.module.css";
import { getApplications } from "../../api/applications";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [pageAvailable, setPageAvailable] = useState(true);

  useEffect(() => {
    const loadApplications = async () => {
      setLoading(true);
      const { applications: newApplications, pageAvailable } =
        await getApplications(page);
      setPageAvailable(pageAvailable);
      setApplications([...applications, ...newApplications]);
      setLoading(false);
    };
    loadApplications();
  }, [page]);

  const loadMoreButton = (
    <Button
      onClick={() => setPage((prevPage) => prevPage + 1)}
      disabled={loading}
    >
      {loading ? "Loading..." : "Load More"}
    </Button>
  );
  const allLoadedText = <div>All applications loaded</div>;

  return (
    <div className={styles.Applications}>
      {applications.map((application) => (
        <SingleApplication key={application.id} application={application} />
      ))}
      {pageAvailable ? loadMoreButton : allLoadedText}
    </div>
  );
};

export default Applications;

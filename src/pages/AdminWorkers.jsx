const AdminWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:3000/api/worker/workers", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setWorkers(res.data));
  }, []);

  return (
    <div>
      <h2>All Workers</h2>

      {workers.map(w => (
        <div key={w._id}>
          {w.name} ({w.workerDetails?.department})
        </div>
      ))}
    </div>
  );
};

export default AdminWorkers;





const JobCard = ({ job }) => {

  const handleApply = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/apply/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: "Atika",
          jobId: job.id
        })
      });

      const data = await res.json();
      alert(data.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="job-card">
      <h3>{job.title}</h3>
           <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>


      <button onClick={handleApply}>
        Apply
      </button>
    </div>
  );
};

export default JobCard;
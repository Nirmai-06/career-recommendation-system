useEffect(() => {
  const fetchPrediction = async () => {
    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        logical: 1,
        creative: 0,
        social: 0,
        experimental: 1,
        tech: 1,
        data: 1,
        leadership: 0,
        workSpeed: 0.7,
      }),
    });

    const result = await response.json();
    setResult(result);
  };

  fetchPrediction();
}, []);
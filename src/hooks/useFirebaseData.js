import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase/config';

export const useFirebaseNodes = () => {
  const [nodes, setNodes] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const nodesRef = ref(db, 'devices');

    const handleValue = (snapshot) => {
      setLoading(false);
      const data = snapshot.val();
      if (data) {
        setNodes(data);
      } else {
        setNodes({});
      }
    };

    const handleError = (err) => {
      setLoading(false);
      setError(err.message);
      console.error("Firebase Nodes Error:", err);
    };

    const unsubscribe = onValue(nodesRef, handleValue, handleError);

    return () => unsubscribe();
  }, []);

  return { nodes, loading, error };
};

export const useFirebaseLogs = () => {
  const [logs, setLogs] = useState({ critical: {}, rescue: {}, receiver: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const logsRef = ref(db, '/');

    const handleValue = (snapshot) => {
      setLoading(false);
      const data = snapshot.val();
      if (data) {
        const critical = data.logs?.critical || {};
        const rescue = data.logs?.rescue || {};
        const receiver = data.receiver_logs || {};

        setLogs({
          critical,
          rescue,
          receiver
        });
      } else {
        setLogs({ critical: {}, rescue: {}, receiver: {} });
      }
    };

    const handleError = (err) => {
      setLoading(false);
      setError(err.message);
      console.error("Firebase Logs Error:", err);
    };

    const unsubscribe = onValue(logsRef, handleValue, handleError);

    return () => unsubscribe();
  }, []);

  return { logs, loading, error };
};

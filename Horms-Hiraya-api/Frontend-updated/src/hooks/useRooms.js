import { useEffect, useState } from "react";
import roomService from "../services/roomService";
import { normalizeRoomList } from "../utils/normalizeRoom";
import { mockRooms } from "../data/mockRooms";

export default function useRooms(params = { status_filter: "Available" }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    roomService
      .getRooms(params)
      .then((data) => {
        if (!mounted) return;
        const list = normalizeRoomList(data);
        setRooms(list.length ? list : mockRooms);
        setUsingFallback(!list.length);
      })
      .catch(() => {
        if (!mounted) return;
        setRooms(mockRooms);
        setUsingFallback(true);
      })
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);

  return { rooms, loading, usingFallback };
}

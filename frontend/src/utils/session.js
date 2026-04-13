import { v4 as uuidv4 } from 'uuid';

const KEY = 'propview_session_id';

export function getSessionId() {
  let sid = localStorage.getItem(KEY);
  if (!sid) { sid = uuidv4(); localStorage.setItem(KEY, sid); }
  return sid;
}

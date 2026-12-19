import { useEffect, useState } from 'react'

// One hook for any "subscribeTo…" service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  const depsKey = JSON.stringify(deps)
  const ready = deps.every((d) => d != null)
  const [state, setState] = useState({ data: initial, error: null, settledKey: null })

  useEffect(() => {
    if (!ready) return // wait until e.g. user.uid exists
    const unsubscribe = subscribe(
      ...deps,
      (value) => setState({ data: value, error: null, settledKey: depsKey }),
      (err) => setState((prev) => ({ ...prev, error: err.message, settledKey: depsKey })),
    )
    return unsubscribe
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscribe, depsKey, ready])

  return {
    data: state.data,
    loading: ready && state.settledKey !== depsKey,
    error: state.settledKey === depsKey ? state.error : null,
  }
}

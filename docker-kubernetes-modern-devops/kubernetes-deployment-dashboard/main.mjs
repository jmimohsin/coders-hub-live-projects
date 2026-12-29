// Kubernetes Deployment Dashboard · local training example
export async function run(input) {
  // Step 1 · Deployment
  const { spec, status, generation } = input;
  const count = (n) => Number.isSafeInteger(n) && n >= 0;
  if (!count(generation) || !count(spec?.replicas) || !count(status?.observedGeneration))
    return { result: "Pending" };
  if (![status.replicas, status.updatedReplicas, status.availableReplicas].every(count))
    return { result: "Pending" };
  const n = spec.replicas;
  // Step 2 · Check freshness
  if (status.observedGeneration !== generation) return { result: "Pending" };
  if (input.paused) return { result: "Paused", desired: n, available: status.availableReplicas };
  // Step 3 · Replica counts
  const ready =
    status.updatedReplicas === n && status.availableReplicas === n && status.replicas === n;
  // Step 4 · Rollout status
  return {
    result: ready ? "Complete" : "Rolling",
    desired: n,
    available: status.availableReplicas,
    updated: status.updatedReplicas,
  };
}

// Step 5 · Check the examples
export const examples = [
  [
    "Ready",
    {
      generation: 3,
      spec: {
        replicas: 3,
      },
      status: {
        observedGeneration: 3,
        updatedReplicas: 3,
        availableReplicas: 3,
        replicas: 3,
      },
    },
    "Complete",
  ],
  [
    "Old pods",
    {
      generation: 3,
      spec: {
        replicas: 3,
      },
      status: {
        observedGeneration: 3,
        updatedReplicas: 1,
        availableReplicas: 3,
        replicas: 3,
      },
    },
    "Rolling",
  ],
  [
    "New spec",
    {
      generation: 3,
      spec: {
        replicas: 3,
      },
      status: {
        observedGeneration: 2,
        updatedReplicas: 3,
        availableReplicas: 3,
        replicas: 3,
      },
    },
    "Pending",
  ],
];

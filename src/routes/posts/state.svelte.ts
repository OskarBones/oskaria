let visiblePostCount = $state(0);

export function getVisiblePostCount () {
  return visiblePostCount;
}

export function incrementVisiblePostCount () {
  visiblePostCount++;
}

export function resetVisiblePostCount () {
  visiblePostCount = 0;
}

// throttle: не чаще, чем раз в ms (с «хвостом» последнего вызова)

function throttle(func, ms) {
  let isThrottled = false;
  let savedArgs;
  let savedThis;

  function wrapper(...args) {
    if (isThrottled) {
      savedArgs = args;
      savedThis = this;
      return;
    }
    func.apply(this, args);
    isThrottled = true;

    setTimeout(() => {
      isThrottled = false;
      if (savedArgs) {
        wrapper.apply(savedThis, savedArgs);
        savedArgs = savedThis = null;
      }
    }, ms);
  }

  return wrapper;
}

function mouseMove() {
  console.log(new Date().toISOString());
}

const throttledMove = throttle(mouseMove, 3000);
// setInterval(throttledMove, 1000);

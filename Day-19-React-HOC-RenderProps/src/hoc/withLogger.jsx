import { useEffect, useRef } from 'react';

/**
 * Higher-Order Component that logs mount/update lifecycle events
 * and injects logger metadata props into the wrapped component.
 */
export default function withLogger(WrappedComponent, label) {
  const componentName = label || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLoggerWrapper(props) {
    const renderCount = useRef(0);
    renderCount.current += 1;

    useEffect(() => {
      const msg = `[withLogger] ${componentName} mounted`;
      console.info(msg, props);
      props.onLog?.(msg);
      return () => {
        const unmountMsg = `[withLogger] ${componentName} unmounted`;
        console.info(unmountMsg);
        props.onLog?.(unmountMsg);
      };
    }, []);

    useEffect(() => {
      if (renderCount.current > 1) {
        const msg = `[withLogger] ${componentName} updated (render #${renderCount.current})`;
        console.info(msg, props);
        props.onLog?.(msg);
      }
    });

    return (
      <WrappedComponent
        {...props}
        loggerMeta={{
          wrappedName: componentName,
          renderCount: renderCount.current,
          loggedAt: new Date().toLocaleTimeString(),
        }}
      />
    );
  }

  WithLoggerWrapper.displayName = `withLogger(${componentName})`;
  return WithLoggerWrapper;
}

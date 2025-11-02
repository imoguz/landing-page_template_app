'use client';

import React from 'react';
import { Alert, Button, Space } from 'antd';

const SaveDiscardBar = ({
  hasUnsavedChanges = false,
  onSave,
  onDiscard,
  isLoading = false,
}) => {
  // Custom animation styles
  const animationStyles = {
    hidden: {
      opacity: 0,
      transform: 'translateY(-100%) translateX(calc(-50% + 180px))',
    },
    visible: {
      opacity: 1,
      transform: 'translateY(0) translateX(calc(-50% + 180px))',
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div
      style={{
        position: 'fixed',
        left: '50%',
        top: '8px',
        zIndex: 9999,
        width: 'fit-content',
        ...(hasUnsavedChanges
          ? animationStyles.visible
          : animationStyles.hidden),
      }}
      className="transition-all duration-300 ease-out"
    >
      {hasUnsavedChanges && (
        <Alert
          message="You have unsaved changes"
          type="warning"
          showIcon
          className="px-5 text-base"
          action={
            <Space direction="horizontal" className="ml-12">
              <Button
                size=""
                color="default"
                variant="outlined"
                onClick={onDiscard}
                disabled={isLoading}
              >
                Discard
              </Button>
              <Button
                size=""
                color="default"
                variant="solid"
                onClick={onSave}
                loading={isLoading}
              >
                Save
              </Button>
            </Space>
          }
        />
      )}
    </div>
  );
};

export default SaveDiscardBar;

'use client';

import React from 'react';
import { EyeOutlined, LeftOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { Button, Tag } from 'antd';

const ADMIN_BASE_PATH = process.env.NEXT_PUBLIC_ADMIN_PATH;

const CustomizeSiderHeader = ({ project, section }) => {
  const router = useRouter();

  return (
    <div className="w-full flex items-center justify-between px-4">
      <Button
        type="text"
        icon={<LeftOutlined />}
        onClick={() =>
          router.push(`/${ADMIN_BASE_PATH}/dashboard/project-management`)
        }
      >
        Back to Projects
      </Button>

      <div className="flex gap-5 items-center">
        {section ? (
          <Button
            type="default"
            shape="default"
            className="rounded-full"
            icon={<EyeOutlined />}
            block
            onClick={() =>
              router.push(
                `/${ADMIN_BASE_PATH}/customize-project/${project?._id}`
              )
            }
          >
            Preview
          </Button>
        ) : (
          <div className="text-center ">
            <Tag color="geekblue" className="px-6 py-1 rounded-full">
              Preview Mode
            </Tag>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomizeSiderHeader;

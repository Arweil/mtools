import { CloseOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';
import type { UploadFile, UploadProps } from 'antd';
import { Flex, Progress, Upload } from 'antd';
import classNames from 'classnames';
import React from 'react';
import ButtonExt from '../ButtonExt';
import type { Theme } from '../ConfigProviderExt/context';
import { usePrefixCls } from '../utils';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import other from './img/other.svg';
import pdf from './img/pdf.svg';
import word from './img/word.svg';
import useStyles from './useStyles';

const { Dragger } = Upload;

export type UploadExtProps = UploadProps & { theme?: Theme };

function getType(name: string) {
  return (
    (/\.(jpg|jpeg|png|gif|webp)$/i.test(name) && 'image') ||
    (/\.(doc|docx)$/i.test(name) && 'word') ||
    (/\.(pdf)$/i.test(name) && 'pdf') ||
    undefined
  );
}

const mapping: Record<string, (file: UploadFile) => React.ReactElement> = {
  image: (file: UploadFile) => {
    let src = '';
    if (file.url) {
      src = file.url;
    } else if (file.originFileObj) {
      src = URL.createObjectURL(file.originFileObj);
    }
    return (
      <img
        src={src}
        onLoad={() => {
          URL.revokeObjectURL(src);
        }}
      />
    );
  },
  pdf: () => <img src={pdf} />,
  word: () => <img src={word} />,
};

export default function UploadExt(props: UploadExtProps) {
  const { mtPrefixCls } = usePrefixCls();
  const { children, className, listType, itemRender, maxCount, theme, ...restProps } = props;

  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const { styles, cx } = useStyles({ tokenExt });

  // listType 不传时启用自定义 picture-card 行列表模式
  const isPictureCard = !listType;
  const internalListType = listType ?? 'picture-card';

  const uploadClassName = cx(
    isPictureCard && styles.pictureCard,
    classNames(className, isPictureCard ? `${mtPrefixCls}-upload-picture-card-wrapper` : ''),
  );

  const UploadBtn = (
    <ButtonExt
      icon={<UploadOutlined />}
      type="text"
      styles={{ root: { backgroundColor: 'transparent' } }}
    >
      上传文件
    </ButtonExt>
  );

  const getSpecificFileType = (file: UploadFile) => {
    let fileType = file?.type || file?.originFileObj?.type;
    if (!fileType) {
      fileType = getType(file.name);
    }
    return Object.keys(mapping).find(type => fileType?.includes(type));
  };

  const getFileIcon = (file: UploadFile) => {
    if (!file) return;
    const specificType = getSpecificFileType(file);
    const renderIcon = (specificType && mapping[specificType]) || (() => <img src={other} />);
    return <div className={`${mtPrefixCls}-upload-file-icon`}>{renderIcon(file)}</div>;
  };

  const reachedMaxCount = maxCount !== undefined && (restProps.fileList?.length ?? 0) >= maxCount;

  const defaultTrigger = reachedMaxCount
    ? null
    : isPictureCard
    ? UploadBtn
    : (listType !== undefined && ['picture-card', 'picture-circle'].includes(listType) && (
        <PlusOutlined />
      )) || <ButtonExt>上传</ButtonExt>;

  return renderWithTheme(
    finTheme,
    themeConfig,
    <Upload
      className={uploadClassName}
      maxCount={maxCount}
      itemRender={(originNode, file, fileList, actions) => {
        if (typeof itemRender === 'function') {
          return itemRender(originNode, file, fileList, actions);
        }
        if (!isPictureCard) {
          return originNode;
        }
        const { status, percent } = file;
        const { remove } = actions;
        return (
          <Flex
            className={classNames(`${mtPrefixCls}-upload-list-item`, `status-${status}`)}
            justify="space-between"
            align="center"
          >
            {status === 'uploading' && (
              <Flex vertical justify="center" align="center" flex={1}>
                上传中
                <Progress
                  type="line"
                  percent={percent}
                  size={['100%', 2]}
                  style={{ marginTop: 5 }}
                  showInfo={false}
                />
              </Flex>
            )}
            {(status === 'done' || status === 'error') && (
              <>
                <Flex align="center">
                  {getFileIcon(file)}
                  <span title={file.name}>{file.name}</span>
                </Flex>
                <CloseOutlined style={{ color: tokenExt.colorBlackL2 }} onClick={remove} />
              </>
            )}
          </Flex>
        );
      }}
      listType={internalListType}
      {...restProps}
    >
      {children || defaultTrigger}
    </Upload>,
  );
}

UploadExt.Dragger = Dragger;

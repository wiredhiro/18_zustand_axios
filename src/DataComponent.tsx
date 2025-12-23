// DataComponent.tsx
import React, { useEffect } from 'react';
import useStore from './useStore';

const DataComponent: React.FC = () => {
  const { data, error, isLoading, fetchData } = useStore();

  useEffect(() => {
    fetchData('/posts'); // サンプルAPIエンドポイント
  }, [fetchData]);

  if (isLoading) return <p>ロード中...</p>;
  if (error) return <p>エラー: {error}</p>;

  return (
    <div>
      {data ? (
        <ul>
          {data.map((item: any) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      ) : (
        <p>データがありません</p>
      )}
    </div>
  );
};

export default DataComponent;

import React, { useState, useEffect } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { checkDouyinLiveStatus, getDouyinLiveStreamUrl, getRecommendedCheckInterval } from '../../utils/douyinLive';
import { startRecording as startLiveRecording, stopRecording as stopLiveRecording } from '../../utils/recorder';

interface DouyinLiveRecorderProps {
  className?: string;
}

const DouyinLiveRecorder: React.FC<DouyinLiveRecorderProps> = ({ className = '' }) => {
  const [douyinId, setDouyinId] = useState<string>('');
  const [checkInterval, setCheckInterval] = useState<number>(getRecommendedCheckInterval()); // 使用推荐的检测间隔
  const [isMonitoring, setIsMonitoring] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [status, setStatus] = useState<string>('就绪');
  const [monitoringInterval, setMonitoringInterval] = useState<NodeJS.Timeout | null>(null);

  const handleStartMonitoring = () => {
    if (!douyinId) {
      setStatus('请输入抖音号');
      return;
    }

    setIsMonitoring(true);
    setStatus('开始监控直播状态...');

    // 启动监控间隔，使用随机化的检测间隔
    const startMonitoring = () => {
      checkLiveStatus();
      // 随机化检测间隔，在基础间隔的80%-120%之间
      const randomizedInterval = checkInterval * (0.8 + Math.random() * 0.4);
      const interval = setTimeout(() => {
        startMonitoring();
      }, randomizedInterval * 1000);
      setMonitoringInterval(interval);
    };

    startMonitoring();
  };

  const handleStopMonitoring = () => {
    if (monitoringInterval) {
      clearTimeout(monitoringInterval);
      setMonitoringInterval(null);
    }
    setIsMonitoring(false);
    setStatus('监控已停止');
  };

  const checkLiveStatus = async () => {
    try {
      setStatus('正在检查直播状态...');
      // 使用工具函数检测抖音直播状态
      const liveStatus = await checkDouyinLiveStatus(douyinId);
      
      if (liveStatus.isLive && !isRecording) {
        startRecording();
      } else if (!liveStatus.isLive && isRecording) {
        stopRecording();
      } else if (liveStatus.isLive) {
        setStatus('直播中，正在录制...');
      } else {
        setStatus('未开播，持续监控中...');
      }
    } catch (error) {
      setStatus('检测直播状态失败');
      console.error('检测直播状态失败:', error);
    }
  };

  const startRecording = async () => {
    try {
      setIsRecording(true);
      setStatus('开始录制直播...');
      // 获取直播流地址
      const streamUrl = await getDouyinLiveStreamUrl('test-room-id');
      if (streamUrl) {
        // 开始录制
        const recordingStatus = await startLiveRecording({
          streamUrl,
          outputPath: `./recordings/${douyinId}_${Date.now()}.mp4`
        });
        if (recordingStatus.isRecording) {
          setStatus('直播中，正在录制...');
        } else {
          setStatus('录制失败');
          setIsRecording(false);
        }
      } else {
        setStatus('获取直播流地址失败');
        setIsRecording(false);
      }
    } catch (error) {
      setStatus('录制失败');
      setIsRecording(false);
      console.error('录制失败:', error);
    }
  };

  const stopRecording = async () => {
    try {
      const recordingStatus = await stopLiveRecording();
      setIsRecording(false);
      if (recordingStatus.duration) {
        setStatus(`直播结束，停止录制，录制时长: ${recordingStatus.duration}秒`);
      } else {
        setStatus('直播结束，停止录制');
      }
    } catch (error) {
      setStatus('停止录制失败');
      console.error('停止录制失败:', error);
    }
  };

  useEffect(() => {
    return () => {
      if (monitoringInterval) {
        clearInterval(monitoringInterval);
      }
    };
  }, [monitoringInterval]);

  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-xl font-semibold mb-4">抖音直播录制</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">抖音号</label>
          <input
            type="text"
            value={douyinId}
            onChange={(e) => setDouyinId(e.target.value)}
            placeholder="请输入抖音号"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">检测间隔（秒）</label>
          <input
            type="number"
            min="60"
            max="3600"
            value={checkInterval}
            onChange={(e) => setCheckInterval(Number(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">建议设置为300秒以上，避免被抖音封禁</p>
        </div>

        <div className="flex space-x-2">
          {!isMonitoring ? (
            <Button onClick={handleStartMonitoring}>
              开始监控
            </Button>
          ) : (
            <Button onClick={handleStopMonitoring} variant="secondary">
              停止监控
            </Button>
          )}
        </div>

        <div className="mt-4">
          <p className="text-sm font-medium">状态：{status}</p>
          <p className="text-xs text-gray-500 mt-1">
            {isMonitoring ? `每 ${checkInterval} 秒检测一次直播状态` : '监控已停止'}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default DouyinLiveRecorder;
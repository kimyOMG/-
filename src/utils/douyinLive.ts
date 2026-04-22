// 抖音直播状态检测工具

interface DouyinLiveStatus {
  isLive: boolean;
  roomId?: string;
  title?: string;
  coverUrl?: string;
  startTime?: number;
}

// 随机生成用户代理
const getRandomUserAgent = (): string => {
  const userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 14_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Mobile/15E148 Safari/604.1'
  ];
  return userAgents[Math.floor(Math.random() * userAgents.length)];
};

// 随机化检测间隔
const getRandomizedInterval = (baseInterval: number): number => {
  // 在基础间隔的80%-120%之间随机
  return baseInterval * (0.8 + Math.random() * 0.4);
};

/**
 * 检测抖音用户是否正在直播
 * @param douyinId 抖音号
 * @returns 直播状态
 */
export const checkDouyinLiveStatus = async (douyinId: string): Promise<DouyinLiveStatus> => {
  try {
    // 这里需要实现实际的抖音直播状态检测逻辑
    // 由于直接请求抖音API可能会被封禁，建议使用代理或第三方服务
    
    // 模拟检测结果
    // 实际项目中，需要通过网络请求获取真实的直播状态
    const isLive = Math.random() > 0.8; // 模拟80%概率不在线，20%概率在线
    
    if (isLive) {
      return {
        isLive: true,
        roomId: `room_${Date.now()}`,
        title: '测试直播',
        coverUrl: 'https://example.com/cover.jpg',
        startTime: Date.now()
      };
    } else {
      return {
        isLive: false
      };
    }
  } catch (error) {
    console.error('检测抖音直播状态失败:', error);
    return {
      isLive: false
    };
  }
};

/**
 * 获取抖音直播流地址
 * @param roomId 直播间ID
 * @returns 直播流地址
 */
export const getDouyinLiveStreamUrl = async (roomId: string): Promise<string | null> => {
  try {
    // 这里需要实现获取抖音直播流地址的逻辑
    // 实际项目中，需要通过网络请求获取真实的直播流地址
    
    // 模拟直播流地址
    return `https://example.com/live/${roomId}.flv`;
  } catch (error) {
    console.error('获取直播流地址失败:', error);
    return null;
  }
};

/**
 * 获取推荐的检测间隔（秒）
 * @returns 推荐的检测间隔
 */
export const getRecommendedCheckInterval = (): number => {
  // 推荐的检测间隔，最小300秒（5分钟）
  return 300;
};
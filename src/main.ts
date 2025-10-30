import './style.css';

// 游戏配置常量
const BOARD_SIZE = 15; // 棋盘大小 15x15
const CELL_SIZE = 40; // 每个格子的大小（像素）
const STONE_RADIUS = 18; // 棋子半径
const CANVAS_SIZE = CELL_SIZE * (BOARD_SIZE - 1); // 画布大小

// 玩家类型常量
const Player = {
  EMPTY: 0,   // 空位
  BLACK: 1,   // 黑方
  WHITE: 2    // 白方
} as const;

// 玩家类型
type Player = typeof Player[keyof typeof Player];

// 方向类型：用于检查胜负的四个方向
type Direction = [number, number];

/**
 * 五子棋游戏类
 * 负责管理游戏状态和逻辑
 */
class GomokuGame {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private board: Player[][];
  private currentPlayer: Player;
  private gameOver: boolean;
  private currentPlayerSpan: HTMLElement;
  private resetBtn: HTMLButtonElement;

  constructor() {
    // 初始化画布和上下文
    this.canvas = document.getElementById('game-board') as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.canvas.width = CANVAS_SIZE;
    this.canvas.height = CANVAS_SIZE;

    // 初始化游戏状态
    this.board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(Player.EMPTY)); // 棋盘二维数组
    this.currentPlayer = Player.BLACK; // 当前玩家，黑方先行
    this.gameOver = false; // 游戏是否结束

    // 获取 DOM 元素
    this.currentPlayerSpan = document.getElementById('current-player')!;
    this.resetBtn = document.getElementById('reset-btn') as HTMLButtonElement;

    // 绑定事件
    this.bindEvents();

    // 绘制初始棋盘
    this.drawBoard();
  }

  /**
   * 绑定事件监听器
   */
  private bindEvents(): void {
    // 棋盘点击事件
    this.canvas.addEventListener('click', (e: MouseEvent) => this.handleClick(e));

    // 重置按钮事件
    this.resetBtn.addEventListener('click', () => this.reset());
  }

  /**
   * 绘制棋盘
   */
  private drawBoard(): void {
    const { ctx } = this;

    // 清空画布
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 绘制棋盘背景
    ctx.fillStyle = '#DEB887';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // 绘制网格线
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;

    for (let i = 0; i < BOARD_SIZE; i++) {
      // 绘制横线
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(CANVAS_SIZE, i * CELL_SIZE);
      ctx.stroke();

      // 绘制竖线
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, CANVAS_SIZE);
      ctx.stroke();
    }

    // 绘制天元和星位（装饰点）
    const stars: [number, number][] = [
      [3, 3], [3, 11], [11, 3], [11, 11], // 四角星位
      [7, 7] // 天元
    ];

    ctx.fillStyle = '#000';
    stars.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x * CELL_SIZE, y * CELL_SIZE, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  /**
   * 绘制所有棋子
   */
  private drawStones(): void {
    const { ctx, board } = this;

    for (let i = 0; i < BOARD_SIZE; i++) {
      for (let j = 0; j < BOARD_SIZE; j++) {
        if (board[i][j] !== Player.EMPTY) {
          const x = j * CELL_SIZE;
          const y = i * CELL_SIZE;

          // 绘制棋子阴影
          ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
          ctx.shadowBlur = 5;
          ctx.shadowOffsetX = 2;
          ctx.shadowOffsetY = 2;

          // 绘制棋子
          ctx.beginPath();
          ctx.arc(x, y, STONE_RADIUS, 0, Math.PI * 2);

          // 根据玩家类型选择颜色
          if (board[i][j] === Player.BLACK) {
            const gradient = ctx.createRadialGradient(x - 5, y - 5, 2, x, y, STONE_RADIUS);
            gradient.addColorStop(0, '#666');
            gradient.addColorStop(1, '#000');
            ctx.fillStyle = gradient;
          } else {
            const gradient = ctx.createRadialGradient(x - 5, y - 5, 2, x, y, STONE_RADIUS);
            gradient.addColorStop(0, '#fff');
            gradient.addColorStop(1, '#ddd');
            ctx.fillStyle = gradient;
          }

          ctx.fill();

          // 重置阴影
          ctx.shadowColor = 'transparent';
        }
      }
    }
  }

  /**
   * 处理画布点击事件
   * @param e - 鼠标事件对象
   */
  private handleClick(e: MouseEvent): void {
    // 如果游戏已结束，不处理点击
    if (this.gameOver) return;

    // 获取点击位置相对于画布的坐标
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 计算最近的交叉点
    const col = Math.round(x / CELL_SIZE);
    const row = Math.round(y / CELL_SIZE);

    // 检查是否在棋盘范围内
    if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) {
      return;
    }

    // 检查该位置是否已有棋子
    if (this.board[row][col] !== Player.EMPTY) {
      return;
    }

    // 落子
    this.placeStone(row, col);
  }

  /**
   * 在指定位置放置棋子
   * @param row - 行索引
   * @param col - 列索引
   */
  private placeStone(row: number, col: number): void {
    // 在棋盘数组中记录棋子
    this.board[row][col] = this.currentPlayer;

    // 重绘棋盘和棋子
    this.drawBoard();
    this.drawStones();

    // 检查是否获胜
    if (this.checkWin(row, col)) {
      this.endGame();
      return;
    }

    // 切换玩家
    this.switchPlayer();
  }

  /**
   * 检查指定位置是否形成五子连珠
   * @param row - 行索引
   * @param col - 列索引
   * @returns 是否获胜
   */
  private checkWin(row: number, col: number): boolean {
    const player = this.board[row][col];

    // 定义四个方向：横、竖、左斜、右斜
    const directions: [Direction, Direction][] = [
      [[0, 1], [0, -1]],   // 横向
      [[1, 0], [-1, 0]],   // 纵向
      [[1, 1], [-1, -1]],  // 左上到右下
      [[1, -1], [-1, 1]]   // 右上到左下
    ];

    // 检查每个方向
    for (const direction of directions) {
      let count = 1; // 当前位置算一个

      // 检查两个相反方向
      for (const [dx, dy] of direction) {
        let newRow = row + dx;
        let newCol = col + dy;

        // 沿着当前方向继续查找相同颜色的棋子
        while (
          newRow >= 0 && newRow < BOARD_SIZE &&
          newCol >= 0 && newCol < BOARD_SIZE &&
          this.board[newRow][newCol] === player
        ) {
          count++;
          newRow += dx;
          newCol += dy;
        }
      }

      // 如果在某个方向上连成五子或更多，则获胜
      if (count >= 5) {
        return true;
      }
    }

    return false;
  }

  /**
   * 切换当前玩家
   */
  private switchPlayer(): void {
    this.currentPlayer = this.currentPlayer === Player.BLACK ? Player.WHITE : Player.BLACK;
    this.updatePlayerDisplay();
  }

  /**
   * 更新玩家显示
   */
  private updatePlayerDisplay(): void {
    this.currentPlayerSpan.textContent = this.currentPlayer === Player.BLACK ? '黑方' : '白方';
    this.currentPlayerSpan.style.color = this.currentPlayer === Player.BLACK ? '#000' : '#666';
  }

  /**
   * 结束游戏
   */
  private endGame(): void {
    this.gameOver = true;
    const winner = this.currentPlayer === Player.BLACK ? '黑方' : '白方';

    // 延迟显示获胜信息，让玩家看到最后一步
    setTimeout(() => {
      alert(`🎉 ${winner}获胜！`);
    }, 100);
  }

  /**
   * 重置游戏
   */
  private reset(): void {
    // 重置棋盘数组
    this.board = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(Player.EMPTY));

    // 重置游戏状态
    this.currentPlayer = Player.BLACK;
    this.gameOver = false;

    // 更新显示
    this.updatePlayerDisplay();

    // 重绘棋盘
    this.drawBoard();
  }
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
  new GomokuGame();
});

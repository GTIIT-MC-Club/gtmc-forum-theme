import { apiInitializer } from "discourse/lib/api";

// 经验榜第一名头上的王冠用主题的像素图标。核心里 crown 只有经验榜在用，全局替换不影响别处
export default apiInitializer((api) => {
  api.replaceIcon("crown", "gtmc-crown");
});

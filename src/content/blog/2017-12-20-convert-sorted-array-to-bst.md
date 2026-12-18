---
title: '[JobHunt]leetcode - Convert Sorted Array to Binary Search Tree'
date: '2017-12-20'
tags:
- leetcode
categories:
- code
section: leetcode
legacyUrl: code/2017/12/20/convert-sorted-array-to-bst
excerpt: https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/description/
---

https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/description/   


```python

    def _build_tree(self, nums, start, end):
        if start > end:
            return
        
        mid = (start + end) / 2
        ret = TreeNode(nums[mid])
        ret.left = self._build_tree(nums, start, mid - 1)
        ret.right = self._build_tree(nums, mid + 1, end)
        return ret

    def sortedArrayToBST(self, nums):
        """
        :type nums: List[int]
        :rtype: TreeNode
        """
        return self._build_tree(nums, 0, len(nums) - 1)

```

---
title: '[JobHunt]leetcode - Roman to Integer'
date: '2014-11-13'
tags:
- leetcode
categories:
- code
section: leetcode
legacyUrl: code/2014/11/13/leetcode-roman-to-int
excerpt: Given a roman numeral, convert it to an integer.
---

Given a roman numeral, convert it to an integer.


```python

def romanToInt(self, s):
    table = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    }

    ret = 0

    for i in xrange(len(s)):
       if ((i>0) and (table[s[i]]>table[s[i-1]])):
            ret += table[s[i]] - 2 * table[s[i-1]]
        else:
            ret += table[s[i]]

    return ret

```

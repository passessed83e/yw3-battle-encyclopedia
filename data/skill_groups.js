/* v490: スキル一覧の分類（大分類 → 小分類 → スキル）。skills は主の場所、also はほかの効果で重ねて表示する場所（再掲）。
   中身は 2026-12-22 にユーザーが tools/skill_group_tool.html で調整したもの。skills の値は skill_master の id。 */
window.YW3_SKILL_GROUPS={
 "version": 2,
 "updated": "2026-12-22",
 "source": "ユーザー調整（2026-12-22）＋v490で複数効果スキルの重ね表示（also）を追加／v491でサブから出たときに発動の3つを振り分け",
 "groups": [
  {
   "name": "攻撃・ダメージアップ",
   "subs": [
    {
     "name": "属性ダメージアップ",
     "skills": ["SKL-290","SKL-280","SKL-339","SKL-244","SKL-337","SKL-342"]
    },
    {
     "name": "ガード崩し",
     "skills": ["SKL-151","SKL-001","SKL-324","SKL-350","SKL-312"]
    },
    {
     "name": "トドメ系",
     "skills": ["SKL-141","SKL-233","SKL-284","SKL-307"]
    },
    {
     "name": "ついげき系",
     "skills": ["SKL-014","SKL-078"]
    },
    {
     "name": "背後・周りにもダメージ",
     "skills": ["SKL-154","SKL-343","SKL-302","SKL-235"]
    },
    {
     "name": "特定の相手へのダメージアップ",
     "skills": ["SKL-351","SKL-219","SKL-231","SKL-228","SKL-271","SKL-204"]
    },
    {
     "name": "攻撃属性追加",
     "skills": ["SKL-248","SKL-249"]
    },
    {
     "name": "その他",
     "skills": ["SKL-037","SKL-177","SKL-218","SKL-273"]
    }
   ]
  },
  {
   "name": "クリティカル",
   "subs": [
    {
     "name": "超クリティカル",
     "skills": ["SKL-325"]
    },
    {
     "name": "クリティカル率UP",
     "skills": ["SKL-008","SKL-296"],
     "also": ["SKL-308"]
    },
    {
     "name": "ギャンブラー系",
     "skills": ["SKL-111","SKL-152","SKL-107","SKL-181"]
    },
    {
     "name": "属性クリティカル率UP",
     "skills": ["SKL-165","SKL-189","SKL-106"]
    },
    {
     "name": "全員クリティカル率UP",
     "skills": ["SKL-143","SKL-303"]
    },
    {
     "name": "クリティカル無効",
     "skills": ["SKL-085","SKL-065","SKL-092","SKL-210","SKL-252","SKL-251"]
    },
    {
     "name": "その他",
     "skills": ["SKL-123"],
     "also": ["SKL-125"]
    }
   ]
  },
  {
   "name": "命中・回避",
   "subs": [
    {
     "name": "必中",
     "skills": ["SKL-042","SKL-060","SKL-304","SKL-195"],
     "also": ["SKL-350","SKL-312"]
    },
    {
     "name": "回避不可",
     "skills": ["SKL-246","SKL-318"]
    },
    {
     "name": "命中ダウン",
     "skills": ["SKL-169","SKL-019"]
    },
    {
     "name": "かたすかし系",
     "skills": ["SKL-030","SKL-170"]
    },
    {
     "name": "こうげき回避率UP",
     "skills": ["SKL-105","SKL-328","SKL-224","SKL-236","SKL-275","SKL-062","SKL-175"]
    },
    {
     "name": "ようじゅつ回避率UP",
     "skills": ["SKL-036","SKL-198","SKL-238"]
    },
    {
     "name": "その他",
     "skills": ["SKL-139","SKL-174"]
    }
   ]
  },
  {
   "name": "防御・耐久",
   "subs": [
    {
     "name": "ダメージ反射",
     "skills": ["SKL-128","SKL-054","SKL-057","SKL-173","SKL-201","SKL-185","SKL-087","SKL-035","SKL-025"]
    },
    {
     "name": "属性軽減系（自分）",
     "skills": ["SKL-192","SKL-162","SKL-159","SKL-193","SKL-147"]
    },
    {
     "name": "属性軽減系（味方全員）",
     "skills": ["SKL-291","SKL-112","SKL-075","SKL-245","SKL-305","SKL-029","SKL-032","SKL-058","SKL-338"]
    },
    {
     "name": "属性受け止め",
     "skills": ["SKL-336","SKL-332","SKL-069"]
    },
    {
     "name": "受けるダメージを減らす",
     "skills": ["SKL-203","SKL-160","SKL-278"]
    },
    {
     "name": "自動ガード",
     "skills": ["SKL-191","SKL-186","SKL-257"]
    },
    {
     "name": "ガード強化",
     "skills": ["SKL-082","SKL-144","SKL-076","SKL-129"]
    },
    {
     "name": "ガード不可",
     "skills": ["SKL-116","SKL-115"]
    },
    {
     "name": "我慢系",
     "skills": ["SKL-088","SKL-038","SKL-300","SKL-323","SKL-098"]
    },
    {
     "name": "無敵系",
     "skills": ["SKL-293","SKL-222"]
    },
    {
     "name": "味方をかばう",
     "skills": ["SKL-149","SKL-258"]
    },
    {
     "name": "属性吸収",
     "skills": ["SKL-292","SKL-148","SKL-188","SKL-283"]
    },
    {
     "name": "その他",
     "skills": ["SKL-311","SKL-215","SKL-164","SKL-340"]
    }
   ]
  },
  {
   "name": "HP回復",
   "subs": [
    {
     "name": "隣接HP回復",
     "skills": ["SKL-017","SKL-015","SKL-056","SKL-135","SKL-172","SKL-242","SKL-018","SKL-232"]
    },
    {
     "name": "正面HP回復",
     "skills": ["SKL-227","SKL-009","SKL-345"]
    },
    {
     "name": "サブに居ると発動",
     "skills": ["SKL-197","SKL-202","SKL-317","SKL-314","SKL-006","SKL-070"]
    },
    {
     "name": "移動待機中にHP回復",
     "skills": ["SKL-214"]
    },
    {
     "name": "分類回復系",
     "skills": ["SKL-220","SKL-225"]
    },
    {
     "name": "ピンチで回復",
     "skills": ["SKL-027","SKL-020"]
    },
    {
     "name": "HP吸収系",
     "skills": ["SKL-044","SKL-083","SKL-101","SKL-335","SKL-240"]
    },
    {
     "name": "さぼると回復",
     "skills": ["SKL-053","SKL-119","SKL-322"]
    },
    {
     "name": "回復妖術強化",
     "skills": ["SKL-168","SKL-327","SKL-118","SKL-153","SKL-039"]
    },
    {
     "name": "その他",
     "skills": ["SKL-349","SKL-199","SKL-081","SKL-217","SKL-261"],
     "also": ["SKL-064","SKL-123","SKL-283","SKL-188"]
    }
   ]
  },
  {
   "name": "気絶・復活",
   "subs": [
    {
     "name": "気絶時復活",
     "skills": ["SKL-041","SKL-034","SKL-301","SKL-221","SKL-263","SKL-262"]
    },
    {
     "name": "復活阻止",
     "skills": ["SKL-051","SKL-289"]
    },
    {
     "name": "理不尽系",
     "skills": ["SKL-117","SKL-136"]
    },
    {
     "name": "その他",
     "skills": ["SKL-259"]
    }
   ]
  },
  {
   "name": "撃破で発動系",
   "subs": [
    {
     "name": "撃破時攻撃力アップ",
     "skills": ["SKL-031","SKL-113","SKL-250"]
    },
    {
     "name": "撃破時HP回復",
     "skills": ["SKL-254","SKL-346"]
    },
    {
     "name": "気絶すると攻撃力アップ",
     "skills": ["SKL-124","SKL-110","SKL-028","SKL-272"]
    },
    {
     "name": "果汁系",
     "skills": ["SKL-122","SKL-276"]
    },
    {
     "name": "その他",
     "skills": ["SKL-211"]
    }
   ]
  },
  {
   "name": "能力アップ・ダウン",
   "subs": [
    {
     "name": "隣接能力アップ",
     "skills": ["SKL-145","SKL-161","SKL-216","SKL-330","SKL-206","SKL-167","SKL-267","SKL-100","SKL-021","SKL-209","SKL-294"]
    },
    {
     "name": "同じスキル・特定の妖怪とつながる",
     "skills": ["SKL-067","SKL-068","SKL-230","SKL-003","SKL-004","SKL-077"]
    },
    {
     "name": "全員能力アップ",
     "skills": ["SKL-229","SKL-091","SKL-140","SKL-205","SKL-331"]
    },
    {
     "name": "つながり方・並び方でアップ",
     "skills": ["SKL-157","SKL-237","SKL-256","SKL-260"]
    },
    {
     "name": "中央時能力UP",
     "skills": ["SKL-096","SKL-179","SKL-137"]
    },
    {
     "name": "ピンチで発動",
     "skills": ["SKL-344","SKL-127","SKL-178","SKL-265","SKL-247","SKL-011","SKL-196"]
    },
    {
     "name": "攻撃する・されるとアップ",
     "skills": ["SKL-059","SKL-264"]
    },
    {
     "name": "まもりアップ",
     "skills": ["SKL-243","SKL-212","SKL-326","SKL-125"],
     "also": ["SKL-340"]
    },
    {
     "name": "HP系",
     "skills": ["SKL-134","SKL-190"]
    },
    {
     "name": "能力ダウン",
     "skills": ["SKL-281","SKL-282","SKL-268"],
     "also": ["SKL-294"]
    },
    {
     "name": "その他",
     "skills": ["SKL-329","SKL-063","SKL-287","SKL-321","SKL-099","SKL-080","SKL-156","SKL-277","SKL-313","SKL-279","SKL-064"],
     "also": ["SKL-148","SKL-292"]
    }
   ]
  },
  {
   "name": "とりつき",
   "subs": [
    {
     "name": "とりつき無効",
     "skills": ["SKL-040","SKL-061","SKL-109","SKL-121","SKL-310","SKL-239"],
     "also": ["SKL-251"]
    },
    {
     "name": "はね返す",
     "skills": ["SKL-084"]
    },
    {
     "name": "必ず成功",
     "skills": ["SKL-043","SKL-102"]
    },
    {
     "name": "複数とりつき",
     "skills": ["SKL-176","SKL-132"]
    },
    {
     "name": "とりつきの効果を強める・弱める",
     "skills": ["SKL-066","SKL-093","SKL-022","SKL-241","SKL-171","SKL-182","SKL-095","SKL-266","SKL-055","SKL-299"]
    },
    {
     "name": "ひとりじめ",
     "skills": ["SKL-138","SKL-315"]
    },
    {
     "name": "おはらい",
     "skills": ["SKL-285","SKL-005","SKL-286"],
     "also": ["SKL-039"]
    },
    {
     "name": "その他",
     "skills": ["SKL-002","SKL-023","SKL-074","SKL-050"]
    }
   ]
  },
  {
   "name": "ルール変更",
   "subs": [
    {
     "name": "特殊",
     "skills": ["SKL-270","SKL-024","SKL-013","SKL-183","SKL-163"]
    }
   ]
  },
  {
   "name": "妖気・必殺技",
   "subs": [
    {
     "name": "妖気がたまりやすくなる",
     "skills": ["SKL-146","SKL-255","SKL-347"]
    },
    {
     "name": "妖気がたまりにくくなる",
     "skills": ["SKL-079"]
    },
    {
     "name": "その他",
     "skills": ["SKL-072","SKL-142"],
     "also": ["SKL-064"]
    }
   ]
  },
  {
   "name": "行動",
   "subs": [
    {
     "name": "先制行動",
     "skills": ["SKL-334","SKL-297","SKL-073","SKL-308"]
    },
    {
     "name": "保留系",
     "skills": ["SKL-108","SKL-288","SKL-226"]
    },
    {
     "name": "さぼらない・さぼりにくい",
     "skills": ["SKL-007","SKL-046","SKL-071","SKL-166"],
     "also": ["SKL-195"]
    },
    {
     "name": "さぼりやすい",
     "skills": ["SKL-274","SKL-158","SKL-187","SKL-097"]
    },
    {
     "name": "行動率変化",
     "skills": ["SKL-319","SKL-320","SKL-130"]
    },
    {
     "name": "むしゃくしゃ系",
     "skills": ["SKL-120","SKL-012","SKL-010"],
     "also": ["SKL-235"]
    },
    {
     "name": "その他",
     "skills": ["SKL-026","SKL-103","SKL-208","SKL-016","SKL-309","SKL-298"]
    }
   ]
  },
  {
   "name": "移動・床",
   "subs": [
    {
     "name": "移動待機時間短縮",
     "skills": ["SKL-086","SKL-094"]
    },
    {
     "name": "移動待機時間増加",
     "skills": ["SKL-223"]
    },
    {
     "name": "攻撃時移動待機化",
     "skills": ["SKL-114","SKL-045","SKL-269"]
    },
    {
     "name": "吹っ飛ばす",
     "skills": ["SKL-150","SKL-306"]
    },
    {
     "name": "床消し",
     "skills": ["SKL-348","SKL-316","SKL-049"]
    },
    {
     "name": "床無効",
     "skills": ["SKL-200","SKL-295"],
     "also": ["SKL-310"]
    },
    {
     "name": "交換待機時間",
     "skills": ["SKL-341","SKL-033","SKL-234"]
    },
    {
     "name": "その他",
     "skills": ["SKL-052","SKL-253"]
    }
   ]
  },
  {
   "name": "その他",
   "subs": [
    {
     "name": "装備没収",
     "skills": ["SKL-155","SKL-184","SKL-090","SKL-126"]
    },
    {
     "name": "その他",
     "skills": ["SKL-213","SKL-194"]
    }
   ]
  },
  {
   "name": "ストーリー限定",
   "subs": [
    {
     "name": "経験値・お金",
     "skills": ["SKL-089","SKL-048","SKL-047","SKL-180"]
    },
    {
     "name": "アイテム",
     "skills": ["SKL-131","SKL-333","SKL-104"]
    },
    {
     "name": "ともだち・玉",
     "skills": ["SKL-207","SKL-133"]
    }
   ]
  }
 ]
};

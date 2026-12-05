"""Başlık bağlantılarında Türkçe harfleri korur.

Python-Markdown'un varsayılan slugify'ı ç, ğ, ö, ş, ü harflerini c, g, o, s, u yapar
ama noktasız "ı" harfini atar (#cks-kriteri). Burada ı ve İ önce "i"ye çevrilir,
gerisi varsayılan davranışla aynıdır (#cikis-kriteri).
"""
from markdown.extensions.toc import slugify as _varsayilan

_TR = str.maketrans({"ı": "i", "İ": "i"})


def turkce_slugify(value, separator):
    return _varsayilan(value.translate(_TR), separator)


def on_config(config):
    if "toc" not in config.markdown_extensions:
        config.markdown_extensions.append("toc")
    config.mdx_configs.setdefault("toc", {})["slugify"] = turkce_slugify
    return config

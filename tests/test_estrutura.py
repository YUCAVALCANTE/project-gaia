"""Testes da estrutura do pacote. Os testes de cada motor chegam com a implementação."""

import importlib

import gaia


def test_versao():
    assert gaia.__version__.startswith("0.")


def test_modulos_importam_e_tem_descricao():
    for nome in gaia.MODULOS:
        modulo = importlib.import_module(f"gaia.{nome}")
        assert modulo.__doc__ and len(modulo.__doc__) > 20, nome

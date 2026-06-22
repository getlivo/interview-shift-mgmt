package com.livo.shifts.common.exception

class UnitNotFoundException(id: Long) : RuntimeException("Unit not found: $id")

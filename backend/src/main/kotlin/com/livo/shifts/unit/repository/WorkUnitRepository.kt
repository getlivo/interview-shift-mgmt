package com.livo.shifts.unit.repository

import com.livo.shifts.unit.entity.WorkUnit
import org.springframework.data.jpa.repository.JpaRepository

interface WorkUnitRepository : JpaRepository<WorkUnit, Long> {
    fun findAllByOrderBySortOrderAscNameAsc(): List<WorkUnit>
}
